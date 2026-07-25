import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { TimerBar } from './components/TimerBar';
import { PowerUpBar } from './components/PowerUpBar';
import { QuestionCard } from './components/QuestionCard';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ResultScreen } from './components/ResultScreen';
import { FormulaSheetModal } from './components/FormulaSheetModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { QUESTIONS_DATA } from './data/questionsData';
import { QuizState, UserAnswer, PowerUpState } from './types';
import { soundManager } from './utils/soundEffects';

const QUESTION_TIME_LIMIT = 90; // 90 seconds per question requirement

export default function App() {
  const [screen, setScreen] = useState<'welcome' | 'quiz' | 'result'>('welcome');
  const [studentName, setStudentName] = useState<string>(() => {
    return localStorage.getItem('fizik_quiz_student_name') || '';
  });

  const [isMuted, setIsMuted] = useState<boolean>(soundManager.getMuted());
  const [isFormulaOpen, setIsFormulaOpen] = useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);

  // Main Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [highestStreak, setHighestStreak] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(QUESTION_TIME_LIMIT);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);

  // Question Answer Interaction State
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isQuestionAnswered, setIsQuestionAnswered] = useState(false);
  const [isQuestionCorrect, setIsQuestionCorrect] = useState<boolean | null>(null);
  const [showSecondChanceMessage, setShowSecondChanceMessage] = useState(false);

  // Power-Up State
  const [powerUps, setPowerUps] = useState<PowerUpState>({
    fiftyFiftyCount: 2,
    triplePointsCount: 2,
    retryAnswerCount: 2,
    activeTripleForCurrentQuestion: false,
    disabledOptionIndicesForCurrentQuestion: [],
    retryUsedForCurrentQuestion: false
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load saved student name
  const handleStartQuiz = (name: string) => {
    setStudentName(name);
    localStorage.setItem('fizik_quiz_student_name', name);

    // Reset Quiz State
    setCurrentQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setHighestStreak(0);
    setTimeRemaining(QUESTION_TIME_LIMIT);
    setAnswers([]);
    setSelectedOption(null);
    setIsQuestionAnswered(false);
    setIsQuestionCorrect(null);
    setShowSecondChanceMessage(false);

    setPowerUps({
      fiftyFiftyCount: 2,
      triplePointsCount: 2,
      retryAnswerCount: 2,
      activeTripleForCurrentQuestion: false,
      disabledOptionIndicesForCurrentQuestion: [],
      retryUsedForCurrentQuestion: false
    });

    setScreen('quiz');
  };

  // Timer Interval Hook
  useEffect(() => {
    if (screen === 'quiz' && !isQuestionAnswered && !isFormulaOpen && !isLeaderboardOpen) {
      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [screen, isQuestionAnswered, currentQuestionIndex, isFormulaOpen, isLeaderboardOpen]);

  // Handle Timeout
  const handleTimeUp = () => {
    if (isQuestionAnswered) return;

    soundManager.playWrongSound();
    setIsQuestionAnswered(true);
    setIsQuestionCorrect(false);
    setSelectedOption(-1);

    const currentQ = QUESTIONS_DATA[currentQuestionIndex];
    const newAnswer: UserAnswer = {
      questionId: currentQ.id,
      selectedOption: -1,
      isCorrect: false,
      timeTakenSeconds: QUESTION_TIME_LIMIT,
      pointsEarned: 0,
      wasTripleApplied: powerUps.activeTripleForCurrentQuestion,
      wasRetryUsed: powerUps.retryUsedForCurrentQuestion,
      wasFiftyFiftyUsed: powerUps.disabledOptionIndicesForCurrentQuestion.length > 0
    };

    setAnswers((prev) => [...prev, newAnswer]);
    setStreak(0);
  };

  // Handle Option Selection
  const handleSelectOption = (optionIndex: number) => {
    if (isQuestionAnswered) return;

    const currentQ = QUESTIONS_DATA[currentQuestionIndex];
    const isCorrect = optionIndex === currentQ.correctAnswer;
    const timeTaken = QUESTION_TIME_LIMIT - timeRemaining;

    // Check if retry (peluang kedua) can be triggered
    if (!isCorrect && (powerUps.retryUsedForCurrentQuestion || powerUps.retryAnswerCount > 0)) {
      if (!powerUps.retryUsedForCurrentQuestion) {
        // Activate Retry (Peluang Kedua) on wrong answer
        soundManager.playWrongSound();
        setPowerUps((prev) => ({
          ...prev,
          retryAnswerCount: prev.retryAnswerCount - 1,
          retryUsedForCurrentQuestion: true,
          disabledOptionIndicesForCurrentQuestion: [
            ...prev.disabledOptionIndicesForCurrentQuestion,
            optionIndex
          ]
        }));
        setShowSecondChanceMessage(true);
        return;
      }
    }

    // Normal or final answer processing
    setShowSecondChanceMessage(false);
    setSelectedOption(optionIndex);
    setIsQuestionAnswered(true);
    setIsQuestionCorrect(isCorrect);

    // Calculate Points
    let basePoints = currentQ.difficulty === 'Asas' ? 10 : currentQ.difficulty === 'Sederhana' ? 20 : 30;
    if (powerUps.activeTripleForCurrentQuestion) {
      basePoints *= 3;
    }

    const pointsEarned = isCorrect ? basePoints : 0;

    if (isCorrect) {
      soundManager.playCorrectSound();
      setScore((prev) => prev + pointsEarned);
      setStreak((prev) => {
        const nextStreak = prev + 1;
        if (nextStreak > highestStreak) setHighestStreak(nextStreak);
        return nextStreak;
      });
    } else {
      soundManager.playWrongSound();
      setStreak(0);
    }

    const newAnswer: UserAnswer = {
      questionId: currentQ.id,
      selectedOption: optionIndex,
      isCorrect: isCorrect,
      timeTakenSeconds: timeTaken,
      pointsEarned: pointsEarned,
      wasTripleApplied: powerUps.activeTripleForCurrentQuestion,
      wasRetryUsed: powerUps.retryUsedForCurrentQuestion,
      wasFiftyFiftyUsed: powerUps.disabledOptionIndicesForCurrentQuestion.length > 0
    };

    setAnswers((prev) => [...prev, newAnswer]);
  };

  // Move to next question or finish quiz
  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < QUESTIONS_DATA.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setTimeRemaining(QUESTION_TIME_LIMIT);
      setSelectedOption(null);
      setIsQuestionAnswered(false);
      setIsQuestionCorrect(null);
      setShowSecondChanceMessage(false);

      // Reset question-specific power-up state
      setPowerUps((prev) => ({
        ...prev,
        activeTripleForCurrentQuestion: false,
        disabledOptionIndicesForCurrentQuestion: [],
        retryUsedForCurrentQuestion: false
      }));
    } else {
      // Quiz Finished!
      setScreen('result');
    }
  };

  // Power-up 1: 50:50 (Eliminate 2 wrong answers)
  const handleUseFiftyFifty = () => {
    if (powerUps.fiftyFiftyCount <= 0 || powerUps.disabledOptionIndicesForCurrentQuestion.length > 0 || isQuestionAnswered) {
      return;
    }

    const currentQ = QUESTIONS_DATA[currentQuestionIndex];
    const wrongIndices = [0, 1, 2, 3].filter((idx) => idx !== currentQ.correctAnswer);

    // Shuffle & pick 2
    const shuffledWrong = wrongIndices.sort(() => Math.random() - 0.5).slice(0, 2);

    setPowerUps((prev) => ({
      ...prev,
      fiftyFiftyCount: prev.fiftyFiftyCount - 1,
      disabledOptionIndicesForCurrentQuestion: shuffledWrong
    }));
  };

  // Power-up 2: 3x Points Multiplier
  const handleUseTriplePoints = () => {
    if (powerUps.triplePointsCount <= 0 || powerUps.activeTripleForCurrentQuestion || isQuestionAnswered) {
      return;
    }

    setPowerUps((prev) => ({
      ...prev,
      triplePointsCount: prev.triplePointsCount - 1,
      activeTripleForCurrentQuestion: true
    }));
  };

  // Power-up 3: Retry / Second chance
  const handleUseRetry = () => {
    if (powerUps.retryAnswerCount <= 0 || powerUps.retryUsedForCurrentQuestion || isQuestionAnswered) {
      return;
    }

    setPowerUps((prev) => ({
      ...prev,
      retryAnswerCount: prev.retryAnswerCount - 1,
      retryUsedForCurrentQuestion: true
    }));
    setShowSecondChanceMessage(true);
  };

  const handleToggleMute = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
  };

  const currentQ = QUESTIONS_DATA[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-sky-500 selection:text-slate-950">
      {/* Top Header */}
      <Header
        studentName={studentName}
        score={score}
        currentIndex={currentQuestionIndex}
        totalQuestions={QUESTIONS_DATA.length}
        streak={streak}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onOpenFormulas={() => setIsFormulaOpen(true)}
        onQuitQuiz={
          screen === 'quiz'
            ? () => {
                if (window.confirm('Adakah anda pasti mahu keluar dari kuiz ini? Kemajuan anda tidak akan disimpan.')) {
                  setScreen('welcome');
                }
              }
            : undefined
        }
      />

      {/* Main View Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 flex flex-col items-center justify-start">
        {screen === 'welcome' && (
          <WelcomeScreen
            initialName={studentName}
            onStartQuiz={handleStartQuiz}
            onOpenFormulas={() => setIsFormulaOpen(true)}
            onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
          />
        )}

        {screen === 'quiz' && (
          <div className="w-full max-w-3xl space-y-4">
            {/* Countdown Timer Bar */}
            <TimerBar
              timeRemaining={timeRemaining}
              totalTime={QUESTION_TIME_LIMIT}
              isPaused={isQuestionAnswered || isFormulaOpen || isLeaderboardOpen}
              onTimeUp={handleTimeUp}
            />

            {/* Power-ups Bar */}
            <PowerUpBar
              powerUps={powerUps}
              isHighDifficulty={currentQ.difficulty === 'Tinggi (KBAT)'}
              onUseFiftyFifty={handleUseFiftyFifty}
              onUseTriplePoints={handleUseTriplePoints}
              onUseRetry={handleUseRetry}
              isQuestionAnswered={isQuestionAnswered}
            />

            {/* Main Question Card */}
            <QuestionCard
              question={currentQ}
              questionIndex={currentQuestionIndex}
              totalQuestions={QUESTIONS_DATA.length}
              disabledOptionIndices={powerUps.disabledOptionIndicesForCurrentQuestion}
              activeTriple={powerUps.activeTripleForCurrentQuestion}
              retryUsed={powerUps.retryUsedForCurrentQuestion}
              onSelectOption={handleSelectOption}
              selectedOption={selectedOption}
              isAnswered={isQuestionAnswered}
              isCorrect={isQuestionCorrect}
              onNextQuestion={handleNextQuestion}
              showSecondChanceMessage={showSecondChanceMessage}
            />
          </div>
        )}

        {screen === 'result' && (
          <ResultScreen
            quizState={{
              studentName,
              currentQuestionIndex,
              score,
              streak,
              highestStreak,
              timeRemaining,
              isPaused: false,
              isFinished: true,
              answers,
              powerUps
            }}
            onRestartQuiz={() => handleStartQuiz(studentName)}
            onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
            onOpenFormulas={() => setIsFormulaOpen(true)}
          />
        )}
      </main>

      {/* Modals */}
      <FormulaSheetModal isOpen={isFormulaOpen} onClose={() => setIsFormulaOpen(false)} />
      <LeaderboardModal isOpen={isLeaderboardOpen} onClose={() => setIsLeaderboardOpen(false)} />

      {/* Footer */}
      <footer className="py-4 border-t border-slate-900 text-center text-xs text-slate-500">
        Kuiz Interaktif Fizik KSSM Tingkatan 4 Bab 4: Haba • Dibatang oleh AI Studio
      </footer>
    </div>
  );
}
