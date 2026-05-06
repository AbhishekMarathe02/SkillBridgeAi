import { useState } from 'react';
import { CheckCircle, Clock, ChevronRight, Award, BarChart3 } from 'lucide-react';

const questions = [
  {
    id: 1, category: 'Aptitude',
    question: 'If a train travels 240 km in 4 hours, what is its average speed?',
    options: ['40 km/h', '50 km/h', '60 km/h', '80 km/h'],
    correct: 2,
  },
  {
    id: 2, category: 'Logical Reasoning',
    question: 'Complete the series: 2, 4, 8, 16, __',
    options: ['24', '28', '32', '36'],
    correct: 2,
  },
  {
    id: 3, category: 'Technical',
    question: 'Which data structure uses LIFO order?',
    options: ['Queue', 'Stack', 'Array', 'Linked List'],
    correct: 1,
  },
  {
    id: 4, category: 'Technical',
    question: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'],
    correct: 2,
  },
  {
    id: 5, category: 'Communication',
    question: 'In professional writing, which is most important?',
    options: ['Using complex vocabulary', 'Being clear and concise', 'Using passive voice', 'Writing long paragraphs'],
    correct: 1,
  },
];

export default function Assessment() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft] = useState(15 * 60); // 15 min mock

  const q = questions[current];
  const progress = ((current) / questions.length) * 100;

  const handleAnswer = (idx: number) => {
    const next = [...answers];
    next[current] = idx;
    setAnswers(next);
  };

  const handleNext = () => {
    if (current < questions.length - 1) setCurrent(c => c + 1);
    else setSubmitted(true);
  };

  const score = answers.filter((a, i) => a === questions[i].correct).length;
  const pct = Math.round((score / questions.length) * 100);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  if (submitted) {
    return (
      <div className="min-h-screen bg-surface-100 flex items-center justify-center p-4">
        <div className="card max-w-lg w-full text-center animate-slide-up">
          <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-6">
            <Award className="w-10 h-10 text-primary-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Assessment Complete!</h2>
          <p className="text-gray-500 mb-8">Here's how you did:</p>

          {/* Score ring */}
          <div className="flex justify-center mb-8">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#e0e9ff" strokeWidth="10" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#1a56db" strokeWidth="10"
                  strokeDasharray={`${pct * 2.51} 251`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-2xl font-extrabold text-primary-600">{pct}%</span>
                <span className="text-xs text-gray-500">{score}/{questions.length}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Correct', value: score, color: 'text-green-600' },
              { label: 'Wrong', value: questions.length - score, color: 'text-red-500' },
              { label: 'Score', value: `${pct}%`, color: 'text-primary-600' },
            ].map(s => (
              <div key={s.label} className="bg-gray-50 rounded-xl p-3">
                <p className={`text-2xl font-extrabold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Q review */}
          <div className="text-left space-y-3 mb-8">
            {questions.map((q, i) => (
              <div key={q.id} className={`p-3 rounded-xl flex items-start gap-3 ${answers[i] === q.correct ? 'bg-green-50' : 'bg-red-50'}`}>
                {answers[i] === q.correct
                  ? <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  : <div className="w-5 h-5 rounded-full bg-red-200 flex items-center justify-center flex-shrink-0 mt-0.5 text-red-600 text-xs font-bold">✗</div>
                }
                <div>
                  <p className="text-sm font-medium text-gray-800">{q.question}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Correct: <span className="font-semibold text-green-700">{q.options[q.correct]}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button id="retake-btn" onClick={() => { setSubmitted(false); setCurrent(0); setAnswers(Array(questions.length).fill(null)); }}
            className="btn-primary w-full justify-center">
            <BarChart3 className="w-5 h-5" /> Retake Assessment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Skill Assessment</h1>
            <p className="text-sm text-gray-500 mt-0.5">Question {current + 1} of {questions.length} — {q.category}</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-gray-100 shadow-soft">
            <Clock className="w-4 h-4 text-primary-600" />
            <span className="font-bold text-gray-800 tabular-nums">{formatTime(timeLeft)}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-gray-100 rounded-full mb-8 overflow-hidden">
          <div
            className="h-full bg-blue-gradient rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="card mb-6 animate-slide-up">
          <span className="badge-blue mb-4 inline-block">{q.category}</span>
          <h2 className="text-xl font-bold text-gray-900 mb-6">{q.question}</h2>

          <div className="space-y-3">
            {q.options.map((opt, i) => (
              <button
                key={i}
                id={`option-${i}`}
                onClick={() => handleAnswer(i)}
                className={`w-full text-left px-5 py-4 rounded-xl border-2 font-medium text-sm transition-all duration-150 ${
                  answers[current] === i
                    ? 'border-primary-600 bg-primary-50 text-primary-700 shadow-blue'
                    : 'border-gray-100 bg-white text-gray-700 hover:border-primary-300 hover:bg-primary-50'
                }`}
              >
                <span className={`inline-block w-7 h-7 rounded-lg mr-3 text-center leading-7 text-xs font-bold ${
                  answers[current] === i ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-500'
                }`}>
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Nav */}
        <div className="flex items-center justify-between">
          <button
            id="prev-btn"
            onClick={() => setCurrent(c => Math.max(0, c - 1))}
            disabled={current === 0}
            className="btn-outline disabled:opacity-40"
          >
            ← Previous
          </button>
          <div className="flex gap-1.5">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === current ? 'bg-primary-600 w-6' : answers[i] !== null ? 'bg-primary-300' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <button
            id="next-btn"
            onClick={handleNext}
            disabled={answers[current] === null}
            className="btn-primary disabled:opacity-50"
          >
            {current === questions.length - 1 ? 'Submit' : 'Next'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
