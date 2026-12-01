import { ArrowRight, CheckCircle2, Clock, Flame, Timer, XCircle } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { pickReactionMeme } from '../data/memes';
import { formatDurationMs, formatSecondsDecimal } from '../utils/quizHelpers';
import MemeCard from './MemeCard';

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizScreen({
  questions,
  secondsPerQuestion,
  onFinish,
}) {
  const totalQuestions = questions.length;
  const questionDurationMs = secondsPerQuestion * 1000;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [currentResult, setCurrentResult] = useState(null); // null while answering
  const [remainingMs, setRemainingMs] = useState(questionDurationMs);
  const [liveElapsedMs, setLiveElapsedMs] = useState(0);
  const [streak, setStreak] = useState(0);

  const startTimestampRef = useRef(0);
  const answeredRef = useRef(false);

  const currentQuestion = questions[currentIndex];
  const completedTimeMs = answers.reduce((sum, item) => sum + item.elapsedMs, 0);
  const totalElapsedDisplayMs =
    completedTimeMs + (currentResult ? currentResult.elapsedMs : liveElapsedMs);

  const commitAnswer = useCallback(
    (selectedIndex, isTimedOut = false) => {
      if (answeredRef.current) return;
      answeredRef.current = true;

      const now = performance.now();
      const elapsedMs = isTimedOut
        ? questionDurationMs
        : Math.min(questionDurationMs, Math.max(150, now - startTimestampRef.current));

      const chosenOption =
        selectedIndex !== null ? currentQuestion.shuffledOptions[selectedIndex] : null;
      const isCorrect = Boolean(chosenOption?.isCorrect);

      const status = isTimedOut ? 'timeout' : isCorrect ? 'correct' : 'wrong';
      const reactionMeme = pickReactionMeme(status, currentIndex);

      const record = {
        questionId: currentQuestion.id,
        category: currentQuestion.category,
        emoji: currentQuestion.emoji,
        question: currentQuestion.question,
        options: currentQuestion.shuffledOptions,
        selectedIndex,
        selectedText: chosenOption ? chosenOption.text : null,
        correctText: currentQuestion.shuffledOptions.find((o) => o.isCorrect)?.text || '',
        isCorrect,
        isTimedOut,
        elapsedMs,
        funFact: currentQuestion.funFact,
        reactionMeme,
      };

      setRemainingMs(isTimedOut ? 0 : Math.max(0, questionDurationMs - elapsedMs));
      setLiveElapsedMs(elapsedMs);
      setStreak((prev) => (isCorrect ? prev + 1 : 0));
      setCurrentResult(record);
      setAnswers((prev) => [...prev, record]);
    },
    [currentIndex, currentQuestion, questionDurationMs]
  );

  // Run per-question countdown interval for the active question
  useEffect(() => {
    answeredRef.current = false;
    startTimestampRef.current = performance.now();

    const intervalId = setInterval(() => {
      if (answeredRef.current) return;
      const elapsed = performance.now() - startTimestampRef.current;
      const left = Math.max(0, questionDurationMs - elapsed);
      setLiveElapsedMs(Math.min(questionDurationMs, elapsed));
      setRemainingMs(left);

      if (left <= 0) {
        commitAnswer(null, true);
      }
    }, 50);

    return () => clearInterval(intervalId);
  }, [currentIndex, questionDurationMs, commitAnswer]);

  const handleNext = useCallback(() => {
    if (!currentResult) return;
    if (currentIndex + 1 < totalQuestions) {
      answeredRef.current = false;
      setRemainingMs(questionDurationMs);
      setLiveElapsedMs(0);
      setCurrentResult(null);
      setCurrentIndex((prev) => prev + 1);
    } else {
      onFinish(answers);
    }
  }, [answers, currentIndex, currentResult, onFinish, questionDurationMs, totalQuestions]);

  // Keyboard shortcuts: 1-4 / A-D to answer, Enter/Space to go next
  useEffect(() => {
    const onKeyDown = (e) => {
      if (!answeredRef.current) {
        const keyMap = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
        };
        const idx = keyMap[e.key.toLowerCase()];
        if (idx !== undefined && idx < currentQuestion.shuffledOptions.length) {
          e.preventDefault();
          commitAnswer(idx, false);
        }
      } else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commitAnswer, currentQuestion, handleNext]);

  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const timerPercent = Math.max(0, Math.min(100, (remainingMs / questionDurationMs) * 100));
  const timerUrgency =
    remainingMs <= 4000 ? 'danger' : remainingMs <= 7000 ? 'warn' : 'normal';

  const correctCount = answers.filter((a) => a.isCorrect).length;
  const progressPercent = ((currentIndex + (currentResult ? 1 : 0)) / totalQuestions) * 100;

  return (
    <section className="card quiz-card">
      {/* Top HUD */}
      <div className="quiz-hud">
        <div className="quiz-hud__left">
          <span className="pill pill--neutral">
            ข้อ {currentIndex + 1} / {totalQuestions}
          </span>
          <span className="pill pill--category">
            {currentQuestion.emoji} {currentQuestion.category}
          </span>
        </div>

        <div className="quiz-hud__right">
          {streak >= 2 && (
            <span className="pill pill--streak">
              <Flame size={14} /> {streak} ติด!
            </span>
          )}
          <span className="pill pill--score">
            <CheckCircle2 size={14} /> {correctCount}
          </span>
          <span className="pill pill--total-time" title="เวลารวมที่ใช้คิด">
            <Clock size={14} /> {formatDurationMs(totalElapsedDisplayMs)}
          </span>
        </div>
      </div>

      {/* Overall progress thin track */}
      <div className="overall-progress" aria-label="ความคืบหน้า">
        <div className="overall-progress__fill" style={{ width: `${progressPercent}%` }} />
      </div>

      {/* Per-question Countdown Timer */}
      <div className={`timer-box timer-box--${timerUrgency}`}>
        <div className="timer-box__header">
          <span className="timer-box__label">
            <Timer size={16} />
            {currentResult
              ? currentResult.isTimedOut
                ? 'หมดเวลาข้อนี้!'
                : `ตอบใน ${formatSecondsDecimal(currentResult.elapsedMs)}`
              : 'เวลาที่เหลือข้อนี้'}
          </span>
          <span className="timer-box__seconds">
            {currentResult ? (currentResult.isTimedOut ? '0 วิ' : 'หยุดเวลา') : `${remainingSeconds} วิ`}
          </span>
        </div>
        <div className="timer-bar">
          <div className="timer-bar__fill" style={{ width: `${timerPercent}%` }} />
        </div>
      </div>

      {/* Question Prompt */}
      <div className="question-block">
        <h2 className="question-text">{currentQuestion.question}</h2>
      </div>

      {/* 4 Options */}
      <div className="options-list">
        {currentQuestion.shuffledOptions.map((option, idx) => {
          const isSelected = currentResult?.selectedIndex === idx;
          const showOutcome = Boolean(currentResult);

          let stateClass = '';
          if (showOutcome) {
            if (option.isCorrect) {
              stateClass = 'option-btn--correct';
            } else if (isSelected && !option.isCorrect) {
              stateClass = 'option-btn--wrong';
            } else {
              stateClass = 'option-btn--muted';
            }
          }

          return (
            <button
              key={`${currentQuestion.id}-${idx}`}
              type="button"
              disabled={showOutcome}
              className={`option-btn ${stateClass}`}
              onClick={() => commitAnswer(idx, false)}
            >
              <span className="option-btn__letter">{CHOICE_LETTERS[idx]}</span>
              <span className="option-btn__text">{option.text}</span>
              {showOutcome && option.isCorrect && (
                <CheckCircle2 className="option-btn__icon option-btn__icon--ok" size={20} />
              )}
              {showOutcome && isSelected && !option.isCorrect && (
                <XCircle className="option-btn__icon option-btn__icon--bad" size={20} />
              )}
            </button>
          );
        })}
      </div>

      {/* Instant Meme Feedback Panel */}
      {currentResult && (
        <div
          className={`feedback-panel ${
            currentResult.isCorrect ? 'feedback-panel--pass' : 'feedback-panel--fail'
          }`}
        >
          <div className="feedback-panel__meme">
            <MemeCard
              compact
              variant={currentResult.isCorrect ? 'pass' : 'fail'}
              image={currentResult.reactionMeme.image}
              topCaption={currentResult.reactionMeme.topCaption}
              bottomCaption={currentResult.reactionMeme.bottomCaption}
            />
          </div>

          <div className="feedback-panel__body">
            <div className="feedback-panel__status">
              {currentResult.isCorrect ? (
                <span className="status-tag status-tag--pass">✅ ถูกต้อง!</span>
              ) : currentResult.isTimedOut ? (
                <span className="status-tag status-tag--fail">⏰ หมดเวลา!</span>
              ) : (
                <span className="status-tag status-tag--fail">❌ ยังไม่ใช่จ้า!</span>
              )}
            </div>

            <p className="feedback-panel__comment">
              {currentResult.isCorrect
                ? currentQuestion.correctReaction
                : currentQuestion.wrongReaction}
            </p>

            <p className="feedback-panel__fact">
              <strong>เกร็ดเรื่องดริว:</strong> {currentQuestion.funFact}
            </p>

            <button type="button" className="btn-primary btn-next" onClick={handleNext}>
              <span>
                {currentIndex + 1 < totalQuestions ? 'ข้อต่อไป' : 'ดูผลคะแนน & มีมสรุป! 🎉'}
              </span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
