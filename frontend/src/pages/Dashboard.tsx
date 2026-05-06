import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';
import { FileText, Brain, Target, Map, TrendingUp, ChevronRight, Award, Briefcase, BookOpen, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const skillData = [
  { skill: 'Python', score: 82 },
  { skill: 'SQL', score: 65 },
  { skill: 'React', score: 74 },
  { skill: 'Aptitude', score: 71 },
  { skill: 'Communication', score: 60 },
  { skill: 'ML', score: 55 },
];

const radarData = skillData.map(s => ({ subject: s.skill, score: s.score, fullMark: 100 }));

const progressData = [
  { month: 'Jan', score: 42 },
  { month: 'Feb', score: 51 },
  { month: 'Mar', score: 60 },
  { month: 'Apr', score: 68 },
  { month: 'May', score: 75 },
];

const quickActions = [
  { icon: FileText, label: 'Upload Resume', desc: 'Analyze your skills', path: '/resume', color: 'bg-blue-100 text-blue-600' },
  { icon: Brain, label: 'Take Assessment', desc: 'Validate your skills', path: '/assessment', color: 'bg-purple-100 text-purple-600' },
  { icon: Target, label: 'View Job Matches', desc: '5 new matches', path: '/jobs', color: 'bg-green-100 text-green-600' },
  { icon: Map, label: 'Learning Roadmap', desc: '30-day plan ready', path: '/roadmap', color: 'bg-orange-100 text-orange-600' },
];

const recentActivity = [
  { icon: Activity, text: 'Resume analyzed — 12 skills extracted', time: '2 hours ago', color: 'text-blue-600 bg-blue-100' },
  { icon: Award, text: 'Assessment completed — Aptitude: 71/100', time: '1 day ago', color: 'text-purple-600 bg-purple-100' },
  { icon: Briefcase, text: 'Matched with 5 new Frontend roles', time: '2 days ago', color: 'text-green-600 bg-green-100' },
  { icon: BookOpen, text: 'Roadmap updated — React course added', time: '3 days ago', color: 'text-orange-600 bg-orange-100' },
];

function EmployabilityRing({ score }: { score: number }) {
  const radius = 54;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (score / 100) * circ;
  return (
    <div className="flex flex-col items-center">
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={radius} fill="none" stroke="#e0e9ff" strokeWidth="12" />
        <circle
          cx="70" cy="70" r={radius} fill="none"
          stroke="url(#blueGrad)" strokeWidth="12"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round" transform="rotate(-90 70 70)"
          style={{ transition: 'stroke-dashoffset 1.2s ease' }}
        />
        <defs>
          <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1a56db" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
        </defs>
        <text x="70" y="65" textAnchor="middle" className="text-2xl font-extrabold fill-gray-900" fontSize="26" fontWeight="800">{score}</text>
        <text x="70" y="85" textAnchor="middle" fill="#6b7280" fontSize="11">/ 100</text>
      </svg>
      <p className="text-sm font-semibold text-gray-700 mt-1">Employability Score</p>
      <span className="badge-green mt-1">↑ +7 this month</span>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'skills'>('overview');
  const firstName = user?.profile?.name?.split(' ')[0] ?? user?.email?.split('@')[0] ?? 'there';

  return (
    <div className="min-h-screen bg-surface-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl font-extrabold text-gray-900">
            Welcome back, <span className="text-gradient">{firstName}</span> 👋
          </h1>
          <p className="text-gray-500 mt-1">Here's your career progress at a glance.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {(['overview', 'skills'] as const).map(t => (
            <button
              key={t}
              id={`tab-${t}`}
              onClick={() => setActiveTab(t)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${
                activeTab === t
                  ? 'bg-primary-600 text-white shadow-blue'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            {/* Top Row */}
            <div className="grid md:grid-cols-3 gap-6">
              {/* Employability Score */}
              <div className="card flex items-center justify-center">
                <EmployabilityRing score={75} />
              </div>

              {/* Progress Chart */}
              <div className="card md:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900">Score Progress</h3>
                  <span className="badge-blue">Last 5 months</span>
                </div>
                <ResponsiveContainer width="100%" height={160}>
                  <AreaChart data={progressData}>
                    <defs>
                      <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1a56db" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#1a56db" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }} />
                    <Area type="monotone" dataKey="score" stroke="#1a56db" strokeWidth={3} fill="url(#scoreGrad)" dot={{ fill: '#1a56db', strokeWidth: 2, r: 4 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {quickActions.map(action => (
                  <Link
                    key={action.path}
                    to={action.path}
                    id={`quick-${action.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className="card group hover:shadow-blue hover:-translate-y-1 flex flex-col gap-3"
                  >
                    <div className={`w-10 h-10 rounded-xl ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <action.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{action.label}</p>
                      <p className="text-xs text-gray-500">{action.desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-primary-600 mt-auto" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary-600" /> Recent Activity
              </h3>
              <div className="space-y-4">
                {recentActivity.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className={`w-9 h-9 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-800 font-medium">{item.text}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="grid md:grid-cols-2 gap-6 animate-fade-in">
            {/* Radar */}
            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4">Skill Radar</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <Radar name="Skills" dataKey="score" stroke="#1a56db" fill="#1a56db" fillOpacity={0.2} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Skill Bars */}
            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4">Skill Breakdown</h3>
              <div className="space-y-5">
                {skillData.map(s => (
                  <div key={s.skill}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-gray-700">{s.skill}</span>
                      <span className="text-sm font-bold text-primary-600">{s.score}%</span>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-gradient rounded-full transition-all duration-700"
                        style={{ width: `${s.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
