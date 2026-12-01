import confetti from 'canvas-confetti';
import {
  Award,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Gift,
  Home,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { getResultMeme } from '../data/memes';
import { QUIZ_PROFILE } from '../data/quizData';
import { formatDurationMs, formatSecondsDecimal } from '../utils/quizHelpers';
import MemeCard from './MemeCard';

export default function ResultScreen({ answers, onReplay, onBackHome }) {
  const total = answers.length;
  const score = answers.filter((a) => a.isCorrect).length;
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  const totalTimeMs = answers.reduce((sum, a) => sum + a.elapsedMs, 0);
  const avgTimeMs = total > 0 ? totalTimeMs / total : 0;
  const passCount = Math.ceil(total * QUIZ_PROFILE.passScoreRatio);

  const resultMeme = getResultMeme(score, total, QUIZ_PROFILE.passScoreRatio);

  const [reviewFilter, setReviewFilter] = useState('all'); // 'all' | 'wrong'
  const [copied, setCopied] = useState(false);

  // ยิงพลุฉลองเมื่อสอบผ่าน!
  useEffect(() => {
    if (!resultMeme.passed) return undefined;

    const timer1 = setTimeout(() => {
      confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#ff4d79', '#ff9f43', '#10b981', '#ffd166', '#ffffff'],
      });
    }, 180);

    const timer2 = setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.7 },
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.7 },
      });
    }, 550);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [resultMeme.passed]);

  const handleCopyShare = async () => {
    const verdict = resultMeme.passed ? 'ผ่านฉลุย ✅' : 'ไม่ผ่าน โดนงอน ❌';
    const text = [
      `💘 ผล Quiz "รู้จักดริวดีแค่ไหน?" (${QUIZ_PROFILE.partnerName} เล่น)`,
      `📊 คะแนน: ${score}/${total} ข้อ (${percent}%) — ${verdict}`,
      `⏱ เวลารวม: ${formatDurationMs(totalTimeMs)} (เฉลี่ย ${formatSecondsDecimal(avgTimeMs)}/ข้อ)`,
      `🏷️ ฉายา: ${resultMeme.title}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const wrongAnswers = answers.filter((a) => !a.isCorrect);
  const displayedAnswers = reviewFilter === 'wrong' ? wrongAnswers : answers;

  return (
    <div className="result-wrapper">
      <section
        className={`card result-card ${
          resultMeme.passed ? 'result-card--pass' : 'result-card--fail'
        }`}
      >
        <div className="result-header">
          <span
            className={`verdict-pill ${
              resultMeme.passed ? 'verdict-pill--pass' : 'verdict-pill--fail'
            }`}
          >
            {resultMeme.badge}
          </span>
          <h1 className="result-title">{resultMeme.title}</h1>
          <p className="result-subtitle">{resultMeme.subtitle}</p>
        </div>

        {/* Big Result Meme Card */}
        <div className="result-meme-stage">
          <MemeCard
            variant={resultMeme.passed ? 'pass' : 'fail'}
            image={resultMeme.image}
            topCaption={resultMeme.topCaption}
            bottomCaption={resultMeme.bottomCaption}
          />
        </div>

        {/* Score Stats Grid */}
        <div className="stats-grid">
          <div className="stat-box">
            <Award size={18} />
            <div className="stat-box__val">
              {score}/{total}
            </div>
            <div className="stat-box__lbl">คะแนน ({percent}%)</div>
          </div>
          <div className="stat-box">
            <Clock size={18} />
            <div className="stat-box__val">{formatDurationMs(totalTimeMs)}</div>
            <div className="stat-box__lbl">เวลารวมทั้งหมด</div>
          </div>
          <div className="stat-box">
            <Sparkles size={18} />
            <div className="stat-box__val">{formatSecondsDecimal(avgTimeMs)}</div>
            <div className="stat-box__lbl">เฉลี่ยต่อข้อ</div>
          </div>
          <div className="stat-box">
            <CheckCircle2 size={18} />
            <div className="stat-box__val">{passCount} ข้อ</div>
            <div className="stat-box__lbl">เกณฑ์สอบผ่าน</div>
          </div>
        </div>

        {/* Reward or Punishment Ticket */}
        <div
          className={`ticket-box ${
            resultMeme.passed ? 'ticket-box--reward' : 'ticket-box--punish'
          }`}
        >
          <div className="ticket-box__icon">
            <Gift size={22} />
          </div>
          <div>
            <div className="ticket-box__title">{resultMeme.rewardTitle}</div>
            <p className="ticket-box__text">{resultMeme.rewardText}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="result-actions">
          <button type="button" className="btn-primary" onClick={onReplay}>
            <RotateCcw size={18} />
            <span>{resultMeme.passed ? 'เล่นอีกรอบทำสถิติใหม่!' : 'เล่นแก้มือเดี๋ยวนี้!'}</span>
          </button>

          <button type="button" className="btn-secondary" onClick={handleCopyShare}>
            {copied ? <Check size={18} /> : <Copy size={18} />}
            <span>{copied ? 'คัดลอกผลแล้ว! ส่งให้ดริวเลย' : 'คัดลอกผลคะแนนไปอวดดริว'}</span>
          </button>

          <button type="button" className="btn-ghost" onClick={onBackHome}>
            <Home size={18} />
            <span>กลับหน้าแรก</span>
          </button>
        </div>
      </section>

      {/* Full Answer Review */}
      <section className="card review-card">
        <div className="review-header">
          <div>
            <h2 className="review-title">เฉลยคำตอบทั้งหมด 📋</h2>
            <p className="review-subtitle">
              ถูก {score} ข้อ · พลาด {wrongAnswers.length} ข้อ
            </p>
          </div>

          <div className="review-tabs">
            <button
              type="button"
              className={`tab-btn ${reviewFilter === 'all' ? 'tab-btn--active' : ''}`}
              onClick={() => setReviewFilter('all')}
            >
              ทั้งหมด ({total})
            </button>
            <button
              type="button"
              className={`tab-btn ${reviewFilter === 'wrong' ? 'tab-btn--active' : ''}`}
              onClick={() => setReviewFilter('wrong')}
            >
              ข้อที่พลาด ({wrongAnswers.length})
            </button>
          </div>
        </div>

        {displayedAnswers.length === 0 ? (
          <div className="review-empty">
            สุดยอด! ไม่มีข้อที่พลาดเลย ตอบถูกทุกข้อ 100% 🏆💖
          </div>
        ) : (
          <div className="review-list">
            {displayedAnswers.map((item, idx) => (
              <div
                key={item.questionId}
                className={`review-item ${
                  item.isCorrect ? 'review-item--ok' : 'review-item--bad'
                }`}
              >
                <div className="review-item__top">
                  <span className="review-item__badge">
                    {item.emoji} {item.category}
                  </span>
                  <span className="review-item__time">
                    {item.isCorrect ? (
                      <CheckCircle2 size={15} className="text-ok" />
                    ) : (
                      <XCircle size={15} className="text-bad" />
                    )}
                    <span>{formatSecondsDecimal(item.elapsedMs)}</span>
                  </span>
                </div>

                <div className="review-item__q">
                  {reviewFilter === 'all' ? `${idx + 1}. ` : ''}
                  {item.question}
                </div>

                <div className="review-item__answers">
                  {!item.isCorrect && (
                    <div className="ans-line ans-line--wrong">
                      <strong>คำตอบที่เลือก:</strong>{' '}
                      {item.isTimedOut ? '⏰ หมดเวลาก่อนตอบ' : item.selectedText}
                    </div>
                  )}
                  <div className="ans-line ans-line--correct">
                    <strong>เฉลยที่ถูกต้อง:</strong> {item.correctText}
                  </div>
                </div>

                <p className="review-item__fact">{item.funFact}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
