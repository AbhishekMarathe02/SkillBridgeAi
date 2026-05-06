import { useState } from 'react';
import { CheckCircle, Circle, ExternalLink, Clock, BookOpen, PlayCircle, Star } from 'lucide-react';

type Duration = '30' | '60' | '90';

const roadmapData: Record<Duration, { week: string; tasks: { title: string; skill: string; provider: string; link: string; hours: number; free: boolean; done: boolean }[] }[]> = {
  '30': [
    {
      week: 'Week 1–2',
      tasks: [
        { title: 'React Fundamentals', skill: 'React', provider: 'YouTube', link: 'https://youtube.com', hours: 8, free: true, done: true },
        { title: 'TypeScript Basics', skill: 'TypeScript', provider: 'Coursera', link: 'https://coursera.org', hours: 6, free: false, done: true },
      ],
    },
    {
      week: 'Week 3–4',
      tasks: [
        { title: 'Advanced React Hooks', skill: 'React', provider: 'YouTube', link: 'https://youtube.com', hours: 5, free: true, done: false },
        { title: 'CSS Grid & Flexbox', skill: 'CSS', provider: 'web.dev', link: 'https://web.dev', hours: 4, free: true, done: false },
        { title: 'REST API Integration', skill: 'REST APIs', provider: 'YouTube', link: 'https://youtube.com', hours: 6, free: true, done: false },
      ],
    },
  ],
  '60': [
    {
      week: 'Week 1–2',
      tasks: [
        { title: 'React Fundamentals', skill: 'React', provider: 'YouTube', link: 'https://youtube.com', hours: 8, free: true, done: true },
        { title: 'TypeScript Basics', skill: 'TypeScript', provider: 'Coursera', link: 'https://coursera.org', hours: 6, free: false, done: true },
      ],
    },
    {
      week: 'Week 3–4',
      tasks: [
        { title: 'Advanced React Hooks', skill: 'React', provider: 'YouTube', link: 'https://youtube.com', hours: 5, free: true, done: false },
        { title: 'State Management (Redux/Zustand)', skill: 'React', provider: 'Udemy', link: 'https://udemy.com', hours: 8, free: false, done: false },
      ],
    },
    {
      week: 'Week 5–6',
      tasks: [
        { title: 'Docker Basics', skill: 'Docker', provider: 'YouTube', link: 'https://youtube.com', hours: 6, free: true, done: false },
        { title: 'System Design Intro', skill: 'System Design', provider: 'YouTube', link: 'https://youtube.com', hours: 10, free: true, done: false },
      ],
    },
    {
      week: 'Week 7–8',
      tasks: [
        { title: 'Build Full-Stack Project', skill: 'React + Node.js', provider: 'Self-guided', link: '#', hours: 20, free: true, done: false },
      ],
    },
  ],
  '90': [
    {
      week: 'Month 1',
      tasks: [
        { title: 'React & TypeScript Mastery', skill: 'React', provider: 'Udemy', link: 'https://udemy.com', hours: 20, free: false, done: true },
        { title: 'Advanced CSS & Animations', skill: 'CSS', provider: 'YouTube', link: 'https://youtube.com', hours: 10, free: true, done: false },
      ],
    },
    {
      week: 'Month 2',
      tasks: [
        { title: 'Docker & Containerization', skill: 'Docker', provider: 'YouTube', link: 'https://youtube.com', hours: 12, free: true, done: false },
        { title: 'System Design Deep Dive', skill: 'System Design', provider: 'NPTEL', link: 'https://nptel.ac.in', hours: 20, free: true, done: false },
        { title: 'SQL Advanced Queries', skill: 'SQL', provider: 'Coursera', link: 'https://coursera.org', hours: 8, free: false, done: false },
      ],
    },
    {
      week: 'Month 3',
      tasks: [
        { title: 'Mock Interviews & Practice', skill: 'Communication', provider: 'LeetCode', link: 'https://leetcode.com', hours: 30, free: true, done: false },
        { title: 'Portfolio Projects', skill: 'React + Docker', provider: 'Self-guided', link: '#', hours: 20, free: true, done: false },
      ],
    },
  ],
};

const providerIcon = (provider: string) => {
  if (provider === 'YouTube') return <PlayCircle className="w-4 h-4 text-red-500" />;
  return <BookOpen className="w-4 h-4 text-primary-600" />;
};

export default function Roadmap() {
  const [duration, setDuration] = useState<Duration>('30');
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set(['React Fundamentals', 'TypeScript Basics']));

  const plan = roadmapData[duration];
  const allTasks = plan.flatMap(w => w.tasks);
  const completedCount = allTasks.filter(t => completedTasks.has(t.title)).length;
  const progress = Math.round((completedCount / allTasks.length) * 100);

  const toggleTask = (title: string) => {
    setCompletedTasks(prev => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-surface-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Learning Roadmap</h1>
          <p className="text-gray-500 mt-1">Your personalised plan to close skill gaps and land your target role.</p>
        </div>

        {/* Duration selector + Progress */}
        <div className="card mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-gray-500 mb-3">Plan Duration</p>
              <div className="flex gap-2">
                {(['30', '60', '90'] as Duration[]).map(d => (
                  <button
                    key={d}
                    id={`duration-${d}`}
                    onClick={() => setDuration(d)}
                    className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                      duration === d
                        ? 'bg-primary-600 text-white shadow-blue'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {d} days
                  </button>
                ))}
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-2 mb-2">
                <Star className="w-4 h-4 text-primary-600" />
                <span className="font-bold text-gray-900">{progress}% Complete</span>
              </div>
              <div className="w-40 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-gradient rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">{completedCount}/{allTasks.length} tasks done</p>
            </div>
          </div>
        </div>

        {/* Plan */}
        <div className="space-y-8 animate-fade-in">
          {plan.map((week, wi) => (
            <div key={week.week}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white text-xs font-bold">
                  {wi + 1}
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{week.week}</h3>
              </div>
              <div className="space-y-3 pl-11">
                {week.tasks.map(task => {
                  const done = completedTasks.has(task.title);
                  return (
                    <div
                      key={task.title}
                      className={`card flex items-center gap-4 transition-all ${done ? 'bg-green-50 border-green-100' : 'hover:shadow-card'}`}
                    >
                      <button
                        id={`task-check-${task.title.replace(/\s+/g, '-').toLowerCase()}`}
                        onClick={() => toggleTask(task.title)}
                        className="flex-shrink-0"
                      >
                        {done
                          ? <CheckCircle className="w-6 h-6 text-green-500" />
                          : <Circle className="w-6 h-6 text-gray-300 hover:text-primary-400 transition-colors" />
                        }
                      </button>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`font-semibold text-gray-900 ${done ? 'line-through text-gray-400' : ''}`}>
                            {task.title}
                          </span>
                          <span className="badge-blue text-xs">{task.skill}</span>
                          {task.free && <span className="badge bg-green-100 text-green-700 text-xs">Free</span>}
                        </div>
                        <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            {providerIcon(task.provider)}{task.provider}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />{task.hours}h
                          </span>
                        </div>
                      </div>

                      <a
                        href={task.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        id={`resource-link-${task.title.replace(/\s+/g, '-').toLowerCase()}`}
                        className="flex-shrink-0 p-2 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
