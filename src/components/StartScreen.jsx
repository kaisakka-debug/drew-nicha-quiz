import { Clock, Heart, HelpCircle, Shuffle, Sparkles, Trophy } from 'lucide-react';
import { QUIZ_PROFILE } from '../data/quizData';

const SPEED_OPTIONS = [
  {
    seconds: 10,
    label: '10 วิ / ข้อ',
    desc: 'สายซิ่ง NA รอบตัด 🏍️',
  },
  {
    seconds: 15,
    label: '15 วิ / ข้อ',
    desc: 'มาตรฐาน (แนะนำ) ⏱️',
  },
  {
    seconds: 25,
    label: '25 วิ / ข้อ',
    desc: 'ชิลๆ จิบชาภูเขา 🍵',
  },
];

export default function StartScreen({
  totalQuestions,
  secondsPerQuestion,
  onChangeSeconds,
  shuffleQuestions,
  onToggleShuffle,
  bestRecord,
  onStart,
}) {
  const passCount = Math.ceil(totalQuestions * QUIZ_PROFILE.passScoreRatio);

  return (
    <section className="card start-card">
      <div className="start-hero">
        <div className="pill pill--love">
          <Heart size={15} fill="currentColor" />
          <span>Quiz พิเศษสำหรับ "{QUIZ_PROFILE.partnerName}"</span>
        </div>

        <h1 className="start-title">
          รู้จัก <span className="highlight">"{QUIZ_PROFILE.nickname}"</span> ดีแค่ไหน?
        </h1>
        <p className="start-subtitle">
          มาลองทดสอบความเป็นแฟนตัวจริงของ <strong>{QUIZ_PROFILE.fullName}</strong> กันหน่อย!
          มีทั้งเรื่องกิน วัยเด็ก สเปกรถ เกม และนิสัยลับๆ — ตอบผ่านมีรางวัล ตอบไม่ผ่านมีมีมงอนรออยู่นะ 😜
        </p>
      </div>

      <div className="info-grid">
        <div className="info-chip">
          <HelpCircle size={18} />
          <div>
            <strong>{totalQuestions} ข้อ</strong>
            <span>ตัวเลือก 4 ข้อทุกข้อ</span>
          </div>
        </div>
        <div className="info-chip">
          <Clock size={18} />
          <div>
            <strong>จับเวลาทุกข้อ</strong>
            <span>พร้อมนับเวลารวม</span>
          </div>
        </div>
        <div className="info-chip">
          <Trophy size={18} />
          <div>
            <strong>ผ่าน {passCount}/{totalQuestions} ข้อ</strong>
            <span>ผ่าน/ไม่ผ่าน มีมีมแจก!</span>
          </div>
        </div>
      </div>

      {bestRecord && (
        <div className="best-banner">
          <Sparkles size={18} />
          <span>
            สถิติสูงสุดบนเครื่องนี้: <strong>{bestRecord.score}/{bestRecord.total} ข้อ</strong> (
            {bestRecord.percent}%) · เวลารวม <strong>{bestRecord.formattedTime}</strong>
          </span>
        </div>
      )}

      <div className="settings-box">
        <div className="settings-label">เลือกระดับความเร็วในการจับเวลา</div>
        <div className="speed-grid">
          {SPEED_OPTIONS.map((opt) => {
            const active = secondsPerQuestion === opt.seconds;
            return (
              <button
                key={opt.seconds}
                type="button"
                className={`speed-btn ${active ? 'speed-btn--active' : ''}`}
                onClick={() => onChangeSeconds(opt.seconds)}
              >
                <span className="speed-btn__time">{opt.label}</span>
                <span className="speed-btn__desc">{opt.desc}</span>
              </button>
            );
          })}
        </div>

        <label className="toggle-row">
          <input
            type="checkbox"
            checked={shuffleQuestions}
            onChange={(e) => onToggleShuffle(e.target.checked)}
          />
          <span className="toggle-row__icon">
            <Shuffle size={16} />
          </span>
          <span className="toggle-row__text">
            สุ่มลำดับคำถาม <small>(ตัวเลือก A-D สุ่มใหม่อัตโนมัติทุกรอบอยู่แล้ว)</small>
          </span>
        </label>
      </div>

      <button type="button" className="btn-primary btn-start" onClick={onStart}>
        <span>พร้อมแล้ว เริ่มจับเวลาเลย!</span>
        <Heart size={20} fill="currentColor" />
      </button>
    </section>
  );
}
