import { useState } from 'react';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import StartScreen from './components/StartScreen';
import { QUIZ_PROFILE, QUIZ_QUESTIONS } from './data/quizData';
import { formatDurationMs, prepareQuizSession } from './utils/quizHelpers';
import './App.css';

const STORAGE_KEY = 'drew-nicha-quiz-best-v1';

function loadBestRecord() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveBestRecord(record) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export default function App() {
  const [stage, setStage] = useState('start'); // 'start' | 'playing' | 'result'
  const [secondsPerQuestion, setSecondsPerQuestion] = useState(
    QUIZ_PROFILE.defaultSecondsPerQuestion
  );
  const [shuffleQuestions, setShuffleQuestions] = useState(false);
  const [sessionQuestions, setSessionQuestions] = useState([]);
  const [sessionKey, setSessionKey] = useState(0);
  const [finalAnswers, setFinalAnswers] = useState([]);
  const [bestRecord, setBestRecord] = useState(() => loadBestRecord());

  const startQuiz = () => {
    const prepared = prepareQuizSession(QUIZ_QUESTIONS, { shuffleQuestions });
    setSessionQuestions(prepared);
    setFinalAnswers([]);
    setSessionKey((prev) => prev + 1);
    setStage('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinish = (answers) => {
    const total = answers.length;
    const score = answers.filter((a) => a.isCorrect).length;
    const percent = total > 0 ? Math.round((score / total) * 100) : 0;
    const totalTimeMs = answers.reduce((sum, a) => sum + a.elapsedMs, 0);

    const isBetter =
      !bestRecord ||
      score > bestRecord.score ||
      (score === bestRecord.score && totalTimeMs < bestRecord.totalTimeMs);

    if (isBetter) {
      const updated = {
        score,
        total,
        percent,
        totalTimeMs,
        formattedTime: formatDurationMs(totalTimeMs),
      };
      setBestRecord(updated);
      saveBestRecord(updated);
    }

    setFinalAnswers(answers);
    setStage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackHome = () => {
    setStage('start');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <header className="app-topbar">
        <div className="brand-mark">
          <span className="brand-mark__heart">💖</span>
          <span>
            {QUIZ_PROFILE.nickname} &amp; {QUIZ_PROFILE.partnerName} Quiz
          </span>
        </div>
        <span className="brand-sub">ฉบับเล่นขำๆ วัดใจแฟนตัวจริง</span>
      </header>

      <main className="app-main">
        {stage === 'start' && (
          <StartScreen
            totalQuestions={QUIZ_QUESTIONS.length}
            secondsPerQuestion={secondsPerQuestion}
            onChangeSeconds={setSecondsPerQuestion}
            shuffleQuestions={shuffleQuestions}
            onToggleShuffle={setShuffleQuestions}
            bestRecord={bestRecord}
            onStart={startQuiz}
          />
        )}

        {stage === 'playing' && (
          <QuizScreen
            key={sessionKey}
            questions={sessionQuestions}
            secondsPerQuestion={secondsPerQuestion}
            onFinish={handleFinish}
          />
        )}

        {stage === 'result' && (
          <ResultScreen
            answers={finalAnswers}
            onReplay={startQuiz}
            onBackHome={handleBackHome}
          />
        )}
      </main>

      <footer className="app-footer">
        ทำด้วยความตั้งใจจาก <strong>{QUIZ_PROFILE.nickname}</strong> ({QUIZ_PROFILE.fullName}) ให้{' '}
        <strong>{QUIZ_PROFILE.partnerName}</strong> เล่นโดยเฉพาะ 🥰
      </footer>
    </div>
  );
}
