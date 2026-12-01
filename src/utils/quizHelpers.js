/**
 * สลับลำดับอาร์เรย์แบบ Fisher-Yates (ไม่แก้ไข array ต้นฉบับ)
 */
export function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * เตรียมชุดคำถามสำหรับรอบใหม่ โดยสุ่มลำดับตัวเลือก 4 ข้อทุกครั้ง
 * และสุ่มลำดับคำถามเฉพาะเมื่อเปิดโหมดสุ่มข้อ (ยกเว้นข้อสุดท้ายที่เป็นข้อโบนัส)
 */
export function prepareQuizSession(questions, { shuffleQuestions = false } = {}) {
  let orderedQuestions = [...questions];

  if (shuffleQuestions && orderedQuestions.length > 1) {
    const bonus = orderedQuestions.find((q) => q.id === 'girlfriend-bonus');
    const rest = orderedQuestions.filter((q) => q.id !== 'girlfriend-bonus');
    orderedQuestions = bonus ? [...shuffleArray(rest), bonus] : shuffleArray(orderedQuestions);
  }

  return orderedQuestions.map((question) => ({
    ...question,
    shuffledOptions: shuffleArray(question.options),
  }));
}

/**
 * แปลงมิลลิวินาทีเป็น MM:SS
 */
export function formatDurationMs(ms) {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * แปลงวินาทีเป็นข้อความอ่านง่าย เช่น 4.2 วิ
 */
export function formatSecondsDecimal(ms) {
  return `${(Math.max(0, ms) / 1000).toFixed(1)} วิ`;
}
