import React from 'react';
import { LessonPlan } from '../types';

interface LessonPreviewSheetProps {
  plan: LessonPlan;
  paperId?: string;
}

function renderMultiline(text: string) {
  if (!text || !text.trim()) {
    return (
      <p style={{ fontStyle: 'italic', color: '#475569' }}>
        (Chưa nhập nội dung)
      </p>
    );
  }
  return text
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((line, idx) => (
      <p key={idx} style={{ textAlign: 'justify', margin: '2pt 0' }}>
        {line}
      </p>
    ));
}

export const LessonPreviewSheet: React.FC<LessonPreviewSheetProps> = ({
  plan,
  paperId = 'previewPaper',
}) => {
  const isPrimary = plan.educationLevel === 'tieu_hoc';
  const minsPerPeriod = isPrimary ? 35 : 45;

  return (
    <div id={paperId} className="a4-sheet">
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          border: 'none',
          marginBottom: '12pt',
        }}
      >
        <tbody>
          <tr>
            <td
              style={{
                width: '45%',
                verticalAlign: 'top',
                textAlign: 'center',
                border: 'none',
                padding: '0 6pt 0 0',
              }}
            >
              <div
                style={{
                  fontWeight: 'bold',
                  fontSize: '11.5pt',
                  textTransform: 'uppercase',
                }}
              >
                {plan.schoolName || 'TRƯỜNG THPT ...'}
              </div>
              <div
                style={{
                  fontWeight: 'bold',
                  fontSize: '11.5pt',
                  textTransform: 'uppercase',
                  marginTop: '2pt',
                }}
              >
                {plan.departmentName || 'TỔ CHUYÊN MÔN'}
              </div>
              <div
                style={{
                  width: '46%',
                  height: 0,
                  borderTop: '1pt solid #000000',
                  margin: '3pt auto 4pt auto',
                }}
              />
              <div style={{ fontSize: '12pt', fontStyle: 'italic' }}>
                Họ và tên giáo viên:{' '}
                <strong>{plan.teacherName || '....................'}</strong>
              </div>
            </td>
            <td
              style={{
                width: '55%',
                verticalAlign: 'top',
                textAlign: 'center',
                border: 'none',
                padding: '0 0 0 6pt',
              }}
            >
              <div
                style={{
                  fontWeight: 'bold',
                  fontSize: '11pt',
                  whiteSpace: 'nowrap',
                }}
              >
                CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
              </div>
              <div
                style={{
                  fontWeight: 'bold',
                  fontSize: '12pt',
                  marginTop: '2pt',
                }}
              >
                Độc lập - Tự do - Hạnh phúc
              </div>
              <div
                style={{
                  width: '48%',
                  height: 0,
                  borderTop: '1pt solid #000000',
                  margin: '3pt auto 0 auto',
                }}
              />
            </td>
          </tr>
        </tbody>
      </table>

      <div style={{ textAlign: 'center', margin: '10pt 0 12pt 0' }}>
        <div
          style={{
            fontWeight: 'bold',
            fontSize: '14pt',
            textTransform: 'uppercase',
          }}
        >
          {isPrimary ? 'KẾ HOẠCH BÀI DẠY (CÔNG VĂN 2345)' : 'KẾ HOẠCH BÀI DẠY'}
        </div>
        <div
          style={{
            fontWeight: 'bold',
            fontSize: '13pt',
            marginTop: '4pt',
          }}
        >
          TÊN BÀI DẠY: {(plan.lessonTitle || '').toUpperCase()}
        </div>
        <div style={{ fontSize: '12.5pt', marginTop: '3pt' }}>
          Môn học/Hoạt động giáo dục: <strong>{plan.subjectName}</strong>; Lớp:{' '}
          <strong>{plan.gradeLevel}</strong>
        </div>
        <div style={{ fontSize: '12.5pt', marginTop: '2pt' }}>
          Thời lượng:{' '}
          <strong>
            {plan.periodCount} tiết ({plan.periodCount * minsPerPeriod} phút)
          </strong>
          {' | '}
          Tiết theo PPCT:{' '}
          <strong>{plan.ppctPeriod ? plan.ppctPeriod : '...'}</strong>
          {' | '}
          Tuần thực hiện:{' '}
          <strong>
            {plan.executionWeek
              ? plan.executionWeek
              : plan.ppctPeriod
                ? Math.ceil(plan.ppctPeriod / 2)
                : '...'}
          </strong>
        </div>
      </div>

      <p style={{ fontWeight: 'bold', fontSize: '13pt', marginTop: '8pt' }}>
        {isPrimary ? 'I. YÊU CẦU CẦN ĐẠT' : 'I. MỤC TIÊU'}
      </p>
      <p style={{ fontWeight: 'bold' }}>1. Về kiến thức:</p>
      {renderMultiline(plan.objKnowledge)}

      <p style={{ fontWeight: 'bold', marginTop: '4pt' }}>2. Về năng lực:</p>
      <p style={{ fontWeight: 'bold', fontStyle: 'italic' }}>
        a) Năng lực chung:
      </p>
      {renderMultiline(plan.objGeneralComp)}
      <p style={{ fontWeight: 'bold', fontStyle: 'italic' }}>
        b) Năng lực đặc thù:
      </p>
      {renderMultiline(plan.objSpecificComp)}

      {plan.showDigitalAiComp && (
        <>
          <p style={{ fontWeight: 'bold', fontStyle: 'italic' }}>
            c) Năng lực số và năng lực AI:
          </p>
          {renderMultiline(plan.objDigitalAiComp)}
        </>
      )}

      <p style={{ fontWeight: 'bold', marginTop: '4pt' }}>3. Về phẩm chất:</p>
      {renderMultiline(plan.objQualities)}

      <p style={{ fontWeight: 'bold', fontSize: '13pt', marginTop: '10pt' }}>
        {isPrimary ? 'II. ĐỒ DÙNG DẠY HỌC' : 'II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU'}
      </p>
      <p style={{ fontWeight: 'bold' }}>1. Đối với giáo viên:</p>
      {renderMultiline(plan.equipTeacher)}
      <p style={{ fontWeight: 'bold' }}>2. Đối với học sinh:</p>
      {renderMultiline(plan.equipStudent)}

      <p style={{ fontWeight: 'bold', fontSize: '13pt', marginTop: '10pt' }}>
        {isPrimary ? 'III. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU' : 'III. TIẾN TRÌNH DẠY HỌC'}
      </p>

      {plan.activities.map((act) => (
        <div key={act.id} style={{ marginBottom: '8pt' }}>
          <p
            style={{
              fontWeight: 'bold',
              marginTop: '8pt',
              marginBottom: '3pt',
            }}
          >
            {act.title} ({act.duration} phút)
          </p>
          <p style={{ margin: '2pt 0' }}>
            <strong>a) Mục tiêu:</strong>
          </p>
          {renderMultiline(act.objective)}
          <p style={{ margin: '2pt 0' }}>
            <strong>b) Nội dung:</strong>
          </p>
          {renderMultiline(act.content)}
          <p style={{ margin: '2pt 0' }}>
            <strong>c) Sản phẩm:</strong>
          </p>
          {renderMultiline(act.product)}
          <p style={{ margin: '2pt 0' }}>
            <strong>d) Tổ chức thực hiện:</strong>
          </p>

          {plan.layoutStyle === 'steps_table' && (
            <table className="plan-table">
              <thead>
                <tr>
                  <th style={{ width: '28%' }}>Các bước</th>
                  <th style={{ width: '72%' }}>
                    Hoạt động của Giáo viên và Học sinh
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ fontWeight: 'bold' }}>
                    Bước 1. Chuyển giao nhiệm vụ
                  </td>
                  <td>{renderMultiline(act.step1)}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 'bold' }}>
                    Bước 2. Thực hiện nhiệm vụ
                  </td>
                  <td>{renderMultiline(act.step2)}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 'bold' }}>
                    Bước 3. Báo cáo, thảo luận
                  </td>
                  <td>{renderMultiline(act.step3)}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 'bold' }}>
                    Bước 4. Kết luận, nhận định
                  </td>
                  <td>{renderMultiline(act.step4)}</td>
                </tr>
              </tbody>
            </table>
          )}

          {plan.layoutStyle === 'gv_hs_table' && (
            <table className="plan-table">
              <thead>
                <tr>
                  <th style={{ width: '50%' }}>HOẠT ĐỘNG CỦA GIÁO VIÊN</th>
                  <th style={{ width: '50%' }}>HOẠT ĐỘNG CỦA HỌC SINH</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <p>
                      <strong>Bước 1: Chuyển giao nhiệm vụ</strong>
                    </p>
                    {renderMultiline(act.step1)}
                    <p style={{ marginTop: '4pt' }}>
                      <strong>Bước 3: Báo cáo, thảo luận</strong>
                    </p>
                    {renderMultiline(act.step3)}
                    <p style={{ marginTop: '4pt' }}>
                      <strong>Bước 4: Kết luận, nhận định</strong>
                    </p>
                    {renderMultiline(act.step4)}
                  </td>
                  <td>
                    <p>
                      <strong>Bước 2: Thực hiện nhiệm vụ</strong>
                    </p>
                    {renderMultiline(act.step2)}
                    <p style={{ marginTop: '4pt' }}>
                      - Tham gia báo cáo, nhận xét bạn tập và tiếp thu chuẩn hóa
                      kĩ thuật của giáo viên.
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          )}

          {plan.layoutStyle === 'linear' && (
            <div>
              <p style={{ margin: '2pt 0', fontStyle: 'italic' }}>
                - Bước 1. Chuyển giao nhiệm vụ:
              </p>
              {renderMultiline(act.step1)}
              <p style={{ margin: '2pt 0', fontStyle: 'italic' }}>
                - Bước 2. Thực hiện nhiệm vụ:
              </p>
              {renderMultiline(act.step2)}
              <p style={{ margin: '2pt 0', fontStyle: 'italic' }}>
                - Bước 3. Báo cáo, thảo luận:
              </p>
              {renderMultiline(act.step3)}
              <p style={{ margin: '2pt 0', fontStyle: 'italic' }}>
                - Bước 4. Kết luận, nhận định:
              </p>
              {renderMultiline(act.step4)}
            </div>
          )}
        </div>
      ))}

      {plan.showReflection &&
        plan.reflectionNote &&
        plan.reflectionNote.trim() !== '' && (
          <div>
            <p style={{ fontWeight: 'bold', fontSize: '13pt', marginTop: '10pt' }}>
              IV. RÚT KINH NGHIỆM SAU TIẾT DẠY
            </p>
            {renderMultiline(plan.reflectionNote)}
          </div>
        )}

      {plan.showSignatures && (
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            border: 'none',
            marginTop: '20pt',
            pageBreakInside: 'avoid',
          }}
        >
          <tbody>
            <tr>
              <td
                style={{
                  width: '50%',
                  verticalAlign: 'top',
                  textAlign: 'center',
                  border: 'none',
                  padding: '4pt',
                }}
              >
                <div style={{ fontStyle: 'italic', fontSize: '12pt' }}>
                  {plan.approvalDate || 'Ngày ..... tháng ..... năm 2026'}
                </div>
                <div
                  style={{
                    fontWeight: 'bold',
                    fontSize: '12.5pt',
                    textTransform: 'uppercase',
                    marginTop: '2pt',
                  }}
                >
                  {plan.approverTitle || 'TỔ TRƯỞNG CHUYÊN MÔN'}
                </div>
                <div style={{ fontStyle: 'italic', fontSize: '11.5pt' }}>
                  (Ký và ghi rõ họ tên)
                </div>
                <div style={{ height: '50pt' }} />
                <div style={{ fontWeight: 'bold', fontSize: '12.5pt' }}>
                  {plan.approverName || '........................................'}
                </div>
              </td>
              <td
                style={{
                  width: '50%',
                  verticalAlign: 'top',
                  textAlign: 'center',
                  border: 'none',
                  padding: '4pt',
                }}
              >
                <div style={{ fontStyle: 'italic', fontSize: '12pt' }}>
                  {plan.approvalDate || 'Ngày ..... tháng ..... năm 2026'}
                </div>
                <div
                  style={{
                    fontWeight: 'bold',
                    fontSize: '12.5pt',
                    textTransform: 'uppercase',
                    marginTop: '2pt',
                  }}
                >
                  GIÁO VIÊN SOẠN BÀI
                </div>
                <div style={{ fontStyle: 'italic', fontSize: '11.5pt' }}>
                  (Ký và ghi rõ họ tên)
                </div>
                <div style={{ height: '50pt' }} />
                <div style={{ fontWeight: 'bold', fontSize: '12.5pt' }}>
                  {plan.teacherName || '........................................'}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
};
