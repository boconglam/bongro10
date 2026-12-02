import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';

function sanitizePdfFilename(raw: string): string {
  const cleaned = (raw || 'giao_an_5512')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 80);
  return `${cleaned || 'giao_an_5512'}.pdf`;
}

export interface ExportPdfOptions {
  isA4Sheet?: boolean;
}

/**
 * Renders any DOM element into a multi-page A4 PDF file and triggers browser download.
 * Works reliably inside sandboxed preview iframes where window.print() is blocked.
 */
export async function exportElementToPdf(
  elementId: string,
  baseFileName: string,
  options?: ExportPdfOptions
): Promise<string> {
  const sourceEl = document.getElementById(elementId);
  if (!sourceEl) {
    throw new Error('Không tìm thấy vùng nội dung cần xuất PDF.');
  }

  if (document.fonts) {
    try {
      await Promise.allSettled([
        document.fonts.load('400 13pt "Times New Roman"'),
        document.fonts.load('700 13pt "Times New Roman"'),
        document.fonts.load('400 13pt "Tinos"'),
        document.fonts.load('700 13pt "Tinos"'),
        document.fonts.load('italic 400 13pt "Tinos"'),
        document.fonts.load('italic 700 13pt "Tinos"'),
      ]);
      await document.fonts.ready;
    } catch {
      // Ignore font readiness check error
    }
  }

  const isA4Sheet = options?.isA4Sheet ?? elementId.toLowerCase().includes('previewpaper');
  const marginTopMm = isA4Sheet ? 15 : 12;
  const marginBottomMm = isA4Sheet ? 15 : 12;
  const marginLeftMm = isA4Sheet ? 22 : 12;
  const marginRightMm = isA4Sheet ? 15 : 12;
  const pageWidthMm = 210;
  const pageHeightMm = 297;
  const printableWidthMm = pageWidthMm - marginLeftMm - marginRightMm;
  const printableHeightMm = pageHeightMm - marginTopMm - marginBottomMm;

  // 96 CSS px per inch = 3.7795275591 px per mm
  const contentWidthPx = Math.round(printableWidthMm * 3.7795275591);

  const host = document.createElement('div');
  host.style.position = 'fixed';
  host.style.left = '-12000px';
  host.style.top = '0';
  host.style.width = `${contentWidthPx}px`;
  host.style.background = '#ffffff';
  host.style.zIndex = '-1';
  host.style.pointerEvents = 'none';
  host.style.fontFamily = '"Times New Roman", "Tinos", Times, serif';

  const clone = sourceEl.cloneNode(true) as HTMLElement;
  clone.removeAttribute('id');
  clone.setAttribute('data-pdf-export-root', 'true');
  clone.classList.add('pdf-times-font');
  clone.querySelectorAll('.no-print').forEach((node) => node.remove());

  clone.style.display = 'block';
  clone.style.width = `${contentWidthPx}px`;
  clone.style.minHeight = 'auto';
  clone.style.maxHeight = 'none';
  clone.style.overflow = 'visible';
  clone.style.margin = '0';
  clone.style.padding = isA4Sheet ? '0' : '8px';
  clone.style.boxShadow = 'none';
  clone.style.border = 'none';
  clone.style.background = '#ffffff';
  clone.style.fontFamily = '"Times New Roman", "Tinos", Times, serif';
  clone.style.color = '#000000';

  host.appendChild(clone);
  document.body.appendChild(host);

  try {
    const scale = 2;
    const rootRect = clone.getBoundingClientRect();

    // Collect candidate vertical break positions (bottom of rows/paragraphs/blocks)
    const breakAnchorsPx = new Set<number>();
    const candidates = clone.querySelectorAll(
      'tr, p, h1, h2, h3, h4, li, section, .pdf-break-anchor'
    );
    candidates.forEach((el) => {
      const rect = (el as HTMLElement).getBoundingClientRect();
      const relBottom = Math.round((rect.bottom - rootRect.top) * scale);
      if (relBottom > 20) {
        breakAnchorsPx.add(relBottom);
      }
    });

    const canvas = await html2canvas(clone, {
      scale,
      backgroundColor: '#ffffff',
      useCORS: true,
      logging: false,
      width: contentWidthPx,
      windowWidth: contentWidthPx,
      onclone: (clonedDoc) => {
        const styleEl = clonedDoc.createElement('style');
        styleEl.textContent = `
          [data-pdf-export-root],
          [data-pdf-export-root] * {
            font-family: "Times New Roman", "Tinos", Times, serif !important;
          }
        `;
        clonedDoc.head.appendChild(styleEl);
      },
    });

    const sortedAnchors = Array.from(breakAnchorsPx)
      .filter((y) => y < canvas.height - 8)
      .sort((a, b) => a - b);

    const pageHeightPx = Math.floor(canvas.width * (printableHeightMm / printableWidthMm));
    const slices: { startY: number; endY: number }[] = [];

    let currentY = 0;
    while (currentY < canvas.height - 2) {
      const maxEnd = Math.min(canvas.height, currentY + pageHeightPx);
      if (maxEnd >= canvas.height - 2) {
        slices.push({ startY: currentY, endY: canvas.height });
        break;
      }

      const minPreferredEnd = currentY + Math.floor(pageHeightPx * 0.45);
      let chosenEnd = maxEnd;

      // Pick the lowest DOM row/paragraph bottom that still fits comfortably on this page
      for (let i = sortedAnchors.length - 1; i >= 0; i--) {
        const y = sortedAnchors[i];
        if (y <= maxEnd && y >= minPreferredEnd) {
          chosenEnd = y;
          break;
        }
      }

      if (chosenEnd <= currentY + 10) {
        chosenEnd = maxEnd;
      }

      slices.push({ startY: currentY, endY: chosenEnd });
      currentY = chosenEnd;
    }

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pageCanvas = document.createElement('canvas');
    const pageCtx = pageCanvas.getContext('2d');
    if (!pageCtx) {
      throw new Error('Trình duyệt không hỗ trợ tạo canvas xuất PDF.');
    }

    slices.forEach((slice, index) => {
      const sliceHeightPx = Math.max(1, slice.endY - slice.startY);
      pageCanvas.width = canvas.width;
      pageCanvas.height = sliceHeightPx;
      pageCtx.fillStyle = '#ffffff';
      pageCtx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
      pageCtx.drawImage(
        canvas,
        0,
        slice.startY,
        canvas.width,
        sliceHeightPx,
        0,
        0,
        canvas.width,
        sliceHeightPx
      );

      const imgData = pageCanvas.toDataURL('image/png');
      const sliceHeightMm = (sliceHeightPx / canvas.width) * printableWidthMm;

      if (index > 0) {
        pdf.addPage();
      }
      pdf.addImage(
        imgData,
        'PNG',
        marginLeftMm,
        marginTopMm,
        printableWidthMm,
        Math.min(printableHeightMm, sliceHeightMm),
        undefined,
        'FAST'
      );
    });

    const fileName = sanitizePdfFilename(baseFileName);
    pdf.save(fileName);
    return fileName;
  } finally {
    document.body.removeChild(host);
  }
}

/**
 * Attempts native browser print and reports whether the print dialog actually fired.
 * Inside sandboxed iframes (e.g. preview frames without allow-modals), beforeprint never fires.
 */
export function tryBrowserPrint(): boolean {
  let triggered = false;
  const onBeforePrint = () => {
    triggered = true;
  };
  window.addEventListener('beforeprint', onBeforePrint, { once: true });
  try {
    window.print();
  } catch {
    triggered = false;
  } finally {
    window.removeEventListener('beforeprint', onBeforePrint);
  }
  return triggered;
}
