import { getLessonAssessmentPackage } from '../data/assessmentSpecs';
import { LessonAssessmentPackage, LessonPlan } from '../types';

function xmlEscape(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

interface ParagraphOpts {
  bold?: boolean;
  italic?: boolean;
  size?: number;
  align?: 'left' | 'center' | 'right' | 'both' | 'justify';
  spaceBefore?: number;
  spaceAfter?: number;
  keepNext?: boolean;
  underline?: boolean;
}

function wParagraph(text: string, opts: ParagraphOpts = {}): string {
  const {
    bold = false,
    italic = false,
    size = 26,
    align = 'both',
    spaceBefore = 30,
    spaceAfter = 30,
    keepNext = false,
    underline = false,
  } = opts;

  const jc = align === 'justify' ? 'both' : align;
  return `
    <w:p>
      <w:pPr>
        <w:jc w:val="${jc}"/>
        <w:spacing w:before="${spaceBefore}" w:after="${spaceAfter}" w:line="276" w:lineRule="auto"/>
        ${keepNext ? '<w:keepNext/>' : ''}
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
          ${bold ? '<w:b/><w:bCs/>' : ''}
          ${italic ? '<w:i/><w:iCs/>' : ''}
          ${underline ? '<w:u w:val="single"/>' : ''}
          <w:sz w:val="${size}"/>
          <w:szCs w:val="${size}"/>
        </w:rPr>
        <w:t xml:space="preserve">${xmlEscape(text)}</w:t>
      </w:r>
    </w:p>
  `;
}

function wMultilineParagraphs(multilineText: string, opts: ParagraphOpts = {}): string {
  if (!multilineText || !multilineText.trim()) {
    return wParagraph('(Chưa nhập nội dung)', { ...opts, italic: true });
  }
  return multilineText
    .split('\n')
    .filter((l) => l.trim() !== '')
    .map((line) => wParagraph(line.trim(), opts))
    .join('');
}

function wShapeHorizontalLine(opts: {
  id: number;
  name: string;
  widthPt: number;
  spaceBefore?: number;
  spaceAfter?: number;
}): string {
  const { id, name, widthPt, spaceBefore = 0, spaceAfter = 30 } = opts;
  const cx = Math.round(widthPt * 12700);
  const safeName = xmlEscape(name);

  return `
    <w:p>
      <w:pPr>
        <w:jc w:val="center"/>
        <w:spacing w:before="${spaceBefore}" w:after="${spaceAfter}" w:line="240" w:lineRule="auto"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
          <w:noProof/>
          <w:sz w:val="8"/>
          <w:szCs w:val="8"/>
        </w:rPr>
        <mc:AlternateContent>
          <mc:Choice Requires="wps">
            <w:drawing>
              <wp:inline distT="0" distB="0" distL="0" distR="0">
                <wp:extent cx="${cx}" cy="0"/>
                <wp:effectExtent l="0" t="6350" r="0" b="6350"/>
                <wp:docPr id="${id}" name="${safeName}"/>
                <wp:cNvGraphicFramePr/>
                <a:graphic>
                  <a:graphicData uri="http://schemas.microsoft.com/office/word/2010/wordprocessingShape">
                    <wps:wsp>
                      <wps:cNvSpPr/>
                      <wps:spPr>
                        <a:xfrm>
                          <a:off x="0" y="0"/>
                          <a:ext cx="${cx}" cy="0"/>
                        </a:xfrm>
                        <a:prstGeom prst="line">
                          <a:avLst/>
                        </a:prstGeom>
                        <a:ln w="12700">
                          <a:solidFill>
                            <a:srgbClr val="000000"/>
                          </a:solidFill>
                        </a:ln>
                      </wps:spPr>
                      <wps:bodyPr/>
                    </wps:wsp>
                  </a:graphicData>
                </a:graphic>
              </wp:inline>
            </w:drawing>
          </mc:Choice>
          <mc:Fallback>
            <w:pict>
              <v:line id="${safeName}" style="width:${widthPt}pt;height:0pt" from="0,0" to="${widthPt}pt,0" strokecolor="#000000" strokeweight="1pt"/>
            </w:pict>
          </mc:Fallback>
        </mc:AlternateContent>
      </w:r>
    </w:p>
  `;
}

function buildStepsTableXml(
  steps: { label: string; content: string }[]
): string {
  const rowsXml = steps
    .map(
      (s) => `
      <w:tr>
        <w:trPr><w:cantSplit/></w:trPr>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="2600" w:type="dxa"/>
            <w:tcMar>
              <w:top w:w="80" w:type="dxa"/><w:bottom w:w="80" w:type="dxa"/>
              <w:left w:w="100" w:type="dxa"/><w:right w:w="100" w:type="dxa"/>
            </w:tcMar>
          </w:tcPr>
          ${wParagraph(s.label, { bold: true, size: 25, align: 'left', spaceBefore: 10, spaceAfter: 10 })}
        </w:tc>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="7038" w:type="dxa"/>
            <w:tcMar>
              <w:top w:w="80" w:type="dxa"/><w:bottom w:w="80" w:type="dxa"/>
              <w:left w:w="100" w:type="dxa"/><w:right w:w="100" w:type="dxa"/>
            </w:tcMar>
          </w:tcPr>
          ${wMultilineParagraphs(s.content, { size: 25, align: 'both', spaceBefore: 15, spaceAfter: 15 })}
        </w:tc>
      </w:tr>
    `
    )
    .join('');

  return `
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="9638" w:type="dxa"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:left w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:right w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:insideH w:val="single" w:sz="4" w:space="0" w:color="000000"/>
          <w:insideV w:val="single" w:sz="4" w:space="0" w:color="000000"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tblGrid>
        <w:gridCol w:w="2600"/>
        <w:gridCol w:w="7038"/>
      </w:tblGrid>
      <w:tr>
        <w:trPr><w:tblHeader/></w:trPr>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="2600" w:type="dxa"/>
            <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
          </w:tcPr>
          ${wParagraph('Các bước', { bold: true, size: 25, align: 'center', spaceBefore: 40, spaceAfter: 40 })}
        </w:tc>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="7038" w:type="dxa"/>
            <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
          </w:tcPr>
          ${wParagraph('Hoạt động của Giáo viên và Học sinh', { bold: true, size: 25, align: 'center', spaceBefore: 40, spaceAfter: 40 })}
        </w:tc>
      </w:tr>
      ${rowsXml}
    </w:tbl>
  `;
}

function buildGvHsTableXml(act: LessonPlan['activities'][number]): string {
  return `
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="9638" w:type="dxa"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:left w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:right w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:insideH w:val="single" w:sz="4" w:space="0" w:color="000000"/>
          <w:insideV w:val="single" w:sz="4" w:space="0" w:color="000000"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tblGrid>
        <w:gridCol w:w="4819"/>
        <w:gridCol w:w="4819"/>
      </w:tblGrid>
      <w:tr>
        <w:trPr><w:tblHeader/></w:trPr>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="4819" w:type="dxa"/>
            <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
          </w:tcPr>
          ${wParagraph('HOẠT ĐỘNG CỦA GIÁO VIÊN', { bold: true, size: 24, align: 'center', spaceBefore: 40, spaceAfter: 40 })}
        </w:tc>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="4819" w:type="dxa"/>
            <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
          </w:tcPr>
          ${wParagraph('HOẠT ĐỘNG CỦA HỌC SINH', { bold: true, size: 24, align: 'center', spaceBefore: 40, spaceAfter: 40 })}
        </w:tc>
      </w:tr>
      <w:tr>
        <w:tc>
          <w:tcPr><w:tcW w:w="4819" w:type="dxa"/></w:tcPr>
          ${wParagraph('Bước 1: Chuyển giao nhiệm vụ', { bold: true, size: 24, align: 'left' })}
          ${wMultilineParagraphs(act.step1, { size: 24 })}
          ${wParagraph('Bước 3: Báo cáo, thảo luận', { bold: true, size: 24, align: 'left', spaceBefore: 60 })}
          ${wMultilineParagraphs(act.step3, { size: 24 })}
          ${wParagraph('Bước 4: Kết luận, nhận định', { bold: true, size: 24, align: 'left', spaceBefore: 60 })}
          ${wMultilineParagraphs(act.step4, { size: 24 })}
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="4819" w:type="dxa"/></w:tcPr>
          ${wParagraph('Bước 2: Thực hiện nhiệm vụ', { bold: true, size: 24, align: 'left' })}
          ${wMultilineParagraphs(act.step2, { size: 24 })}
          ${wParagraph('- Tham gia báo cáo, nhận xét bạn tập và tiếp thu chuẩn hóa kĩ thuật từ giáo viên.', { size: 24, spaceBefore: 60 })}
        </w:tc>
      </w:tr>
    </w:tbl>
  `;
}

function buildAssessmentPackageDocxXml(
  pkg: LessonAssessmentPackage,
  romanPrefix: string
): string {
  const specCols = [550, 2388, 1700, 1700, 1900, 1400];
  const specHeaders = [
    'TT',
    'Nội dung / Yêu cầu cần đạt',
    'Mức độ: Biết',
    'Mức độ: Hiểu',
    'Mức độ: Vận dụng',
    'Hình thức & Công cụ',
  ];

  const specHeaderCells = specHeaders
    .map(
      (title, idx) => `
      <w:tc>
        <w:tcPr>
          <w:tcW w:w="${specCols[idx]}" w:type="dxa"/>
          <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
          <w:tcMar>
            <w:top w:w="70" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/>
            <w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/>
          </w:tcMar>
        </w:tcPr>
        ${wParagraph(title, { bold: true, size: 22, align: 'center', spaceBefore: 20, spaceAfter: 20 })}
      </w:tc>`
    )
    .join('');

  const specRowsXml = pkg.specRows
    .map(
      (row) => `
      <w:tr>
        <w:trPr><w:cantSplit/></w:trPr>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="${specCols[0]}" w:type="dxa"/>
            <w:tcMar><w:top w:w="60" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:left w:w="70" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tcMar>
          </w:tcPr>
          ${wParagraph(String(row.stt), { bold: true, size: 22, align: 'center', spaceBefore: 10, spaceAfter: 10 })}
        </w:tc>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="${specCols[1]}" w:type="dxa"/>
            <w:tcMar><w:top w:w="60" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:left w:w="70" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tcMar>
          </w:tcPr>
          ${wParagraph(row.contentArea, { bold: true, size: 22, align: 'left', spaceBefore: 10, spaceAfter: 10 })}
          ${wParagraph(row.learningOutcome, { size: 22, align: 'both', spaceBefore: 10, spaceAfter: 10 })}
        </w:tc>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="${specCols[2]}" w:type="dxa"/>
            <w:tcMar><w:top w:w="60" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:left w:w="70" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tcMar>
          </w:tcPr>
          ${wParagraph(row.levelKnow, { size: 22, align: 'both', spaceBefore: 10, spaceAfter: 10 })}
        </w:tc>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="${specCols[3]}" w:type="dxa"/>
            <w:tcMar><w:top w:w="60" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:left w:w="70" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tcMar>
          </w:tcPr>
          ${wParagraph(row.levelUnderstand, { size: 22, align: 'both', spaceBefore: 10, spaceAfter: 10 })}
        </w:tc>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="${specCols[4]}" w:type="dxa"/>
            <w:tcMar><w:top w:w="60" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:left w:w="70" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tcMar>
          </w:tcPr>
          ${wParagraph(row.levelApply, { size: 22, align: 'both', spaceBefore: 10, spaceAfter: 10 })}
        </w:tc>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="${specCols[5]}" w:type="dxa"/>
            <w:tcMar><w:top w:w="60" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:left w:w="70" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tcMar>
          </w:tcPr>
          ${wParagraph(row.methodTool, { size: 22, align: 'both', spaceBefore: 10, spaceAfter: 10 })}
        </w:tc>
      </w:tr>`
    )
    .join('');

  const rubricCols = [2538, 3550, 3550];
  const rubricHeaders = ['Tiêu chí đánh giá', 'Mức ĐẠT (Đ)', 'Mức CHƯA ĐẠT (CĐ)'];

  const rubricHeaderCells = rubricHeaders
    .map(
      (title, idx) => `
      <w:tc>
        <w:tcPr>
          <w:tcW w:w="${rubricCols[idx]}" w:type="dxa"/>
          <w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>
          <w:tcMar>
            <w:top w:w="70" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/>
            <w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/>
          </w:tcMar>
        </w:tcPr>
        ${wParagraph(title, { bold: true, size: 23, align: 'center', spaceBefore: 20, spaceAfter: 20 })}
      </w:tc>`
    )
    .join('');

  const rubricRowsXml = pkg.rubricRows
    .map(
      (r) => `
      <w:tr>
        <w:trPr><w:cantSplit/></w:trPr>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="${rubricCols[0]}" w:type="dxa"/>
            <w:tcMar><w:top w:w="70" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tcMar>
          </w:tcPr>
          ${wParagraph(r.criterion, { bold: true, size: 23, align: 'left', spaceBefore: 10, spaceAfter: 10 })}
          ${wParagraph(`Trọng số: ${r.weightLabel}`, { italic: true, size: 21, align: 'left', spaceBefore: 0, spaceAfter: 10 })}
        </w:tc>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="${rubricCols[1]}" w:type="dxa"/>
            <w:tcMar><w:top w:w="70" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tcMar>
          </w:tcPr>
          ${wParagraph(r.datStandard, { size: 23, align: 'both', spaceBefore: 10, spaceAfter: 10 })}
        </w:tc>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="${rubricCols[2]}" w:type="dxa"/>
            <w:tcMar><w:top w:w="70" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tcMar>
          </w:tcPr>
          ${wParagraph(r.chuaDatStandard, { size: 23, align: 'both', spaceBefore: 10, spaceAfter: 10 })}
        </w:tc>
      </w:tr>`
    )
    .join('');

  return `
    ${wParagraph(`${romanPrefix} BẢNG ĐẶC TẢ & RUBRIC ĐÁNH GIÁ XẾP LOẠI (ĐẠT / CHƯA ĐẠT)`, {
      bold: true,
      size: 26,
      align: 'left',
      spaceBefore: 140,
      keepNext: true,
    })}
    ${wParagraph(`1. ${pkg.specTitle}`, {
      bold: true,
      size: 25,
      align: 'left',
      spaceBefore: 60,
      keepNext: true,
    })}
    ${wParagraph(pkg.specIntro, {
      italic: true,
      size: 24,
      align: 'both',
      spaceBefore: 20,
      spaceAfter: 60,
      keepNext: true,
    })}
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="9638" w:type="dxa"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:left w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:right w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:insideH w:val="single" w:sz="4" w:space="0" w:color="000000"/>
          <w:insideV w:val="single" w:sz="4" w:space="0" w:color="000000"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tblGrid>
        ${specCols.map((w) => `<w:gridCol w:w="${w}"/>`).join('')}
      </w:tblGrid>
      <w:tr>
        <w:trPr><w:tblHeader/></w:trPr>
        ${specHeaderCells}
      </w:tr>
      ${specRowsXml}
    </w:tbl>
    ${wParagraph(`2. ${pkg.rubricTitle}`, {
      bold: true,
      size: 25,
      align: 'left',
      spaceBefore: 120,
      keepNext: true,
    })}
    ${wParagraph(`Quy tắc xếp loại (Thông tư 22/2021/TT-BGDĐT): ${pkg.passRule}`, {
      size: 24,
      align: 'both',
      spaceBefore: 20,
      spaceAfter: 60,
      keepNext: true,
    })}
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="9638" w:type="dxa"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:left w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:right w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          <w:insideH w:val="single" w:sz="4" w:space="0" w:color="000000"/>
          <w:insideV w:val="single" w:sz="4" w:space="0" w:color="000000"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tblGrid>
        ${rubricCols.map((w) => `<w:gridCol w:w="${w}"/>`).join('')}
      </w:tblGrid>
      <w:tr>
        <w:trPr><w:tblHeader/></w:trPr>
        ${rubricHeaderCells}
      </w:tr>
      ${rubricRowsXml}
    </w:tbl>
  `;
}

function buildDocxDocumentXml(plan: LessonPlan): string {
  let bodyXml = '';
  const isPrimary = plan.educationLevel === 'tieu_hoc';

  const deptUpper = (plan.departmentName || 'TỔ CHUYÊN MÔN').toUpperCase();
  const deptLinePt = Math.max(72, Math.min(130, Math.round(deptUpper.trim().length * 5.2)));

  bodyXml += `
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="9638" w:type="dxa"/>
        <w:tblBorders>
          <w:top w:val="none" w:sz="0" w:space="0" w:color="auto"/>
          <w:left w:val="none" w:sz="0" w:space="0" w:color="auto"/>
          <w:bottom w:val="none" w:sz="0" w:space="0" w:color="auto"/>
          <w:right w:val="none" w:sz="0" w:space="0" w:color="auto"/>
          <w:insideH w:val="none" w:sz="0" w:space="0" w:color="auto"/>
          <w:insideV w:val="none" w:sz="0" w:space="0" w:color="auto"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tblGrid>
        <w:gridCol w:w="4240"/>
        <w:gridCol w:w="5398"/>
      </w:tblGrid>
      <w:tr>
        <w:tc>
          <w:tcPr><w:tcW w:w="4240" w:type="dxa"/></w:tcPr>
          ${wParagraph((plan.schoolName || 'TRƯỜNG ...').toUpperCase(), { bold: true, size: 23, align: 'center', spaceBefore: 0, spaceAfter: 20 })}
          ${wParagraph(deptUpper, { bold: true, size: 23, align: 'center', spaceBefore: 0, spaceAfter: 10 })}
          ${wShapeHorizontalLine({ id: 1, name: 'DuongKeToChuyenMon', widthPt: deptLinePt, spaceBefore: 0, spaceAfter: 40 })}
          ${wParagraph('Giáo viên: ' + (plan.teacherName || '....................'), { italic: true, size: 24, align: 'center', spaceBefore: 20, spaceAfter: 0 })}
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="5398" w:type="dxa"/></w:tcPr>
          ${wParagraph('CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM', { bold: true, size: 22, align: 'center', spaceBefore: 0, spaceAfter: 20 })}
          ${wParagraph('Độc lập - Tự do - Hạnh phúc', { bold: true, size: 24, align: 'center', spaceBefore: 0, spaceAfter: 10 })}
          ${wShapeHorizontalLine({ id: 2, name: 'DuongKeTieuNgu', widthPt: 148, spaceBefore: 0, spaceAfter: 0 })}
        </w:tc>
      </w:tr>
    </w:tbl>
  `;

  bodyXml += wParagraph(isPrimary ? 'KẾ HOẠCH BÀI DẠY (CÔNG VĂN 2345)' : 'KẾ HOẠCH BÀI DẠY', {
    bold: true,
    size: 28,
    align: 'center',
    spaceBefore: 160,
    spaceAfter: 50,
  });
  bodyXml += wParagraph('TÊN BÀI DẠY: ' + (plan.lessonTitle || '').toUpperCase(), {
    bold: true,
    size: 26,
    align: 'center',
    spaceBefore: 30,
    spaceAfter: 30,
  });
  bodyXml += wParagraph(`Môn học/Hoạt động giáo dục: ${plan.subjectName}; Lớp: ${plan.gradeLevel}`, {
    size: 25,
    align: 'center',
    spaceBefore: 20,
    spaceAfter: 20,
  });
  const minsPerPeriod = isPrimary ? 35 : 45;
  const ppctVal = plan.ppctPeriod ? String(plan.ppctPeriod) : '...';
  const weekVal = plan.executionWeek
    ? String(plan.executionWeek)
    : plan.ppctPeriod
      ? String(Math.ceil(plan.ppctPeriod / 2))
      : '...';
  bodyXml += wParagraph(
    `Thời lượng: ${plan.periodCount} tiết (${plan.periodCount * minsPerPeriod} phút) | Tiết theo PPCT: ${ppctVal} | Tuần thực hiện: ${weekVal}`,
    {
      bold: true,
      size: 25,
      align: 'center',
      spaceBefore: 20,
      spaceAfter: 140,
    }
  );

  bodyXml += wParagraph(isPrimary ? 'I. YÊU CẦU CẦN ĐẠT' : 'I. MỤC TIÊU', {
    bold: true,
    size: 26,
    align: 'left',
    spaceBefore: 100,
    spaceAfter: 40,
    keepNext: true,
  });
  bodyXml += wParagraph('1. Về kiến thức:', { bold: true, size: 26, align: 'left', keepNext: true });
  bodyXml += wMultilineParagraphs(plan.objKnowledge);

  bodyXml += wParagraph('2. Về năng lực:', { bold: true, size: 26, align: 'left', spaceBefore: 50, keepNext: true });
  bodyXml += wParagraph('a) Năng lực chung:', { bold: true, italic: true, size: 26, align: 'left', keepNext: true });
  bodyXml += wMultilineParagraphs(plan.objGeneralComp);
  bodyXml += wParagraph('b) Năng lực đặc thù:', { bold: true, italic: true, size: 26, align: 'left', keepNext: true });
  bodyXml += wMultilineParagraphs(plan.objSpecificComp);

  if (plan.showDigitalAiComp) {
    bodyXml += wParagraph('c) Năng lực số và năng lực AI:', { bold: true, italic: true, size: 26, align: 'left', keepNext: true });
    bodyXml += wMultilineParagraphs(plan.objDigitalAiComp);
  }

  bodyXml += wParagraph('3. Về phẩm chất:', { bold: true, size: 26, align: 'left', spaceBefore: 50, keepNext: true });
  bodyXml += wMultilineParagraphs(plan.objQualities);

  bodyXml += wParagraph(isPrimary ? 'II. ĐỒ DÙNG DẠY HỌC' : 'II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU', {
    bold: true,
    size: 26,
    align: 'left',
    spaceBefore: 100,
    keepNext: true,
  });
  bodyXml += wParagraph('1. Đối với giáo viên:', { bold: true, size: 26, align: 'left', keepNext: true });
  bodyXml += wMultilineParagraphs(plan.equipTeacher);
  bodyXml += wParagraph('2. Đối với học sinh:', { bold: true, size: 26, align: 'left', keepNext: true });
  bodyXml += wMultilineParagraphs(plan.equipStudent);

  bodyXml += wParagraph(isPrimary ? 'III. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU' : 'III. TIẾN TRÌNH DẠY HỌC', {
    bold: true,
    size: 26,
    align: 'left',
    spaceBefore: 100,
    keepNext: true,
  });

  plan.activities.forEach((act) => {
    bodyXml += wParagraph(`${act.title} (${act.duration} phút)`, {
      bold: true,
      size: 26,
      align: 'left',
      spaceBefore: 100,
      spaceAfter: 30,
      keepNext: true,
    });
    bodyXml += wParagraph('a) Mục tiêu:', { bold: true, size: 26, align: 'left', keepNext: true });
    bodyXml += wMultilineParagraphs(act.objective);
    bodyXml += wParagraph('b) Nội dung:', { bold: true, size: 26, align: 'left', keepNext: true });
    bodyXml += wMultilineParagraphs(act.content);
    bodyXml += wParagraph('c) Sản phẩm:', { bold: true, size: 26, align: 'left', keepNext: true });
    bodyXml += wMultilineParagraphs(act.product);
    bodyXml += wParagraph('d) Tổ chức thực hiện:', { bold: true, size: 26, align: 'left', keepNext: true });

    if (plan.layoutStyle === 'steps_table') {
      bodyXml += buildStepsTableXml([
        { label: 'Bước 1. Chuyển giao nhiệm vụ', content: act.step1 },
        { label: 'Bước 2. Thực hiện nhiệm vụ', content: act.step2 },
        { label: 'Bước 3. Báo cáo, thảo luận', content: act.step3 },
        { label: 'Bước 4. Kết luận, nhận định', content: act.step4 },
      ]);
    } else if (plan.layoutStyle === 'gv_hs_table') {
      bodyXml += buildGvHsTableXml(act);
    } else {
      bodyXml += wParagraph('- Bước 1. Chuyển giao nhiệm vụ:', { italic: true, size: 26, align: 'left', keepNext: true });
      bodyXml += wMultilineParagraphs(act.step1);
      bodyXml += wParagraph('- Bước 2. Thực hiện nhiệm vụ:', { italic: true, size: 26, align: 'left', keepNext: true });
      bodyXml += wMultilineParagraphs(act.step2);
      bodyXml += wParagraph('- Bước 3. Báo cáo, thảo luận:', { italic: true, size: 26, align: 'left', keepNext: true });
      bodyXml += wMultilineParagraphs(act.step3);
      bodyXml += wParagraph('- Bước 4. Kết luận, nhận định:', { italic: true, size: 26, align: 'left', keepNext: true });
      bodyXml += wMultilineParagraphs(act.step4);
    }
  });

  const hasReflection = Boolean(plan.showReflection && plan.reflectionNote && plan.reflectionNote.trim());
  if (hasReflection) {
    bodyXml += wParagraph('IV. RÚT KINH NGHIỆM SAU TIẾT DẠY', {
      bold: true,
      size: 26,
      align: 'left',
      spaceBefore: 100,
      keepNext: true,
    });
    bodyXml += wMultilineParagraphs(plan.reflectionNote);
  }

  const assessmentPackage = getLessonAssessmentPackage(plan);
  if (assessmentPackage) {
    bodyXml += buildAssessmentPackageDocxXml(
      assessmentPackage,
      hasReflection ? 'V.' : 'IV.'
    );
  }

  if (plan.showSignatures) {
    bodyXml += wParagraph('', { spaceBefore: 100, spaceAfter: 40 });
    bodyXml += `
      <w:tbl>
        <w:tblPr>
          <w:tblW w:w="9638" w:type="dxa"/>
          <w:tblBorders>
            <w:top w:val="none" w:sz="0" w:space="0" w:color="auto"/>
            <w:left w:val="none" w:sz="0" w:space="0" w:color="auto"/>
            <w:bottom w:val="none" w:sz="0" w:space="0" w:color="auto"/>
            <w:right w:val="none" w:sz="0" w:space="0" w:color="auto"/>
            <w:insideH w:val="none" w:sz="0" w:space="0" w:color="auto"/>
            <w:insideV w:val="none" w:sz="0" w:space="0" w:color="auto"/>
          </w:tblBorders>
        </w:tblPr>
        <w:tblGrid>
          <w:gridCol w:w="4819"/>
          <w:gridCol w:w="4819"/>
        </w:tblGrid>
        <w:tr>
          <w:trPr><w:cantSplit/></w:trPr>
          <w:tc>
            <w:tcPr><w:tcW w:w="4819" w:type="dxa"/></w:tcPr>
            ${wParagraph(plan.approvalDate || 'Ngày ..... tháng ..... năm 2026', { italic: true, size: 24, align: 'center', spaceBefore: 0, spaceAfter: 20 })}
            ${wParagraph((plan.approverTitle || 'TỔ TRƯỞNG CHUYÊN MÔN').toUpperCase(), { bold: true, size: 25, align: 'center', spaceBefore: 0, spaceAfter: 20 })}
            ${wParagraph('(Ký và ghi rõ họ tên)', { italic: true, size: 23, align: 'center', spaceBefore: 0, spaceAfter: 520 })}
            ${wParagraph(plan.approverName || '........................................', { bold: true, size: 25, align: 'center', spaceBefore: 0, spaceAfter: 0 })}
          </w:tc>
          <w:tc>
            <w:tcPr><w:tcW w:w="4819" w:type="dxa"/></w:tcPr>
            ${wParagraph(plan.approvalDate || 'Ngày ..... tháng ..... năm 2026', { italic: true, size: 24, align: 'center', spaceBefore: 0, spaceAfter: 20 })}
            ${wParagraph('GIÁO VIÊN SOẠN BÀI', { bold: true, size: 25, align: 'center', spaceBefore: 0, spaceAfter: 20 })}
            ${wParagraph('(Ký và ghi rõ họ tên)', { italic: true, size: 23, align: 'center', spaceBefore: 0, spaceAfter: 520 })}
            ${wParagraph(plan.teacherName || '........................................', { bold: true, size: 25, align: 'center', spaceBefore: 0, spaceAfter: 0 })}
          </w:tc>
        </w:tr>
      </w:tbl>
    `;
  }

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
    <w:document
      xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
      xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"
      xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
      xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
      xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape"
      xmlns:v="urn:schemas-microsoft-com:vml"
      xmlns:o="urn:schemas-microsoft-com:office:office"
      mc:Ignorable="wps">
      <w:body>
        ${bodyXml}
        <w:sectPr>
          <w:pgSz w:w="11906" w:h="16838"/>
          <w:pgMar w:top="1134" w:right="850" w:bottom="1134" w:left="1417" w:header="708" w:footer="708" w:gutter="0"/>
        </w:sectPr>
      </w:body>
    </w:document>`;
}

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = (crc >>> 8) ^ CRC32_TABLE[(crc ^ bytes[i]) & 0xff];
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function createZipBlob(files: { name: string; content: string }[]): Blob {
  const encoder = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  files.forEach((file) => {
    const nameBytes = encoder.encode(file.name);
    const dataBytes = encoder.encode(file.content);
    const checksum = crc32(dataBytes);
    const size = dataBytes.length;

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, checksum, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, dataBytes);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, checksum, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + size;
  });

  const centralDirSize = centralParts.reduce((s, p) => s + p.length, 0);
  const endRecord = new Uint8Array(22);
  const ev = new DataView(endRecord.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralDirSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const allParts = [...localParts, ...centralParts, endRecord];
  const totalBytes = allParts.reduce((sum, p) => sum + p.byteLength, 0);
  const merged = new Uint8Array(new ArrayBuffer(totalBytes));
  let cursor = 0;
  for (const part of allParts) {
    merged.set(part, cursor);
    cursor += part.byteLength;
  }

  return new Blob([merged.buffer], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
}

function sanitizeFileName(name: string): string {
  return (name || 'Giao_An_5512')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 80);
}

export function buildLessonPlanDocxBlob(plan: LessonPlan): { blob: Blob; fileName: string } {
  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
    <Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
      <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
      <Default Extension="xml" ContentType="application/xml"/>
      <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
    </Types>`;

  const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
    <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
      <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
    </Relationships>`;

  const documentXml = buildDocxDocumentXml(plan);

  const blob = createZipBlob([
    { name: '[Content_Types].xml', content: contentTypesXml },
    { name: '_rels/.rels', content: relsXml },
    { name: 'word/document.xml', content: documentXml },
  ]);

  return {
    blob,
    fileName: `${sanitizeFileName(plan.lessonTitle)}.docx`,
  };
}

export function exportLessonPlanToDocx(plan: LessonPlan): void {
  const { blob, fileName } = buildLessonPlanDocxBlob(plan);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
