import { useState } from 'react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Legend
} from 'recharts';
import { AlertTriangle, TrendingUp, BookOpen, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const gapData = [
  { subject: 'Python', user: 82, required: 90, fullMark: 100 },
  { subject: 'SQL', user: 65, required: 80, fullMark: 100 },
  { subject: 'React', user: 74, required: 85, fullMark: 100 },
  { subject: 'Docker', user: 30, required: 75, fullMark: 100 },
  { subject: 'System Design', user: 20, required: 70, fullMark: 100 },
  { subject: 'Communication', user: 60, required: 65, fullMark: 100 },
];

const gaps = gapData
  .map(d => ({ skill: d.subject, user: d.user, required: d.required, gap: d.required - d.user }))
  .filter(d => d.gap > 0)
  .sort((a, b) => b.gap - a.gap);

function severityBadge(gap: number) {
  if (gap >= 40) return <span className="badge bg-red-100 text-red-600">Critical</span>;
  if (gap >= 20) return <span className="badge bg-orange-100 text-orange-600">High</span>;
  return <span className="badge bg-yellow-100 text-yellow-600">Medium</span>;
}

export default function SkillGap() {
  const [selectedJob, setSelectedJob] = useState('Frontend Developer at TechCorp');

  return (
    <div className="min-h-screen bg-surface-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Skill Gap Analysis</h1>
          <p className="text-gray-500 mt-1">See exactly what skills you need to land your target role.</p>
        </div>

        {/* Job Selector */}
        <div className="card mb-8">
          <p className="text-sm font-semibold text-gray-500 mb-2">Analysing gap for</p>
          <div className="flex flex-wrap gap-2">
            {['Frontend Developer at TechCorp', 'ML Engineer at AI Ventures', 'Data Analyst at DataInsights'].map(j => (
              <button
                key={j}
                id={`job-select-${j.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setSelectedJob(j)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  selectedJob === j
                    ? 'bg-primary-600 text-white shadow-blue'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {j}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Radar Chart */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-4">Skill Comparison</h3>
            <ResponsiveContainer width="100%" height={320}>
              <RadarChart data={gapData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <Radar name="Your Skills" dataKey="user" stroke="#1a56db" fill="#1a56db" fillOpacity={0.2} strokeWidth={2} />
                <Radar name="Required" dataKey="required" stroke="#f97316" fill="#f97316" fillOpacity={0.1} strokeWidth={2} strokeDasharray="4 4" />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Gap List */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" /> Gaps to Close
            </h3>
            <div className="space-y-5">
              {gaps.map(g => (
                <div key={g.skill}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-800">{g.skill}</span>
                      {severityBadge(g.gap)}
                    </div>
                    <span className="text-xs text-gray-500">{g.user}% → {g.required}%</span>
                  </div>
                  <div className="relative h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="absolute h-full bg-orange-200 rounded-full" style={{ width: `${g.required}%` }} />
                    <div className="absolute h-full bg-blue-gradient rounded-full" style={{ width: `${g.user}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary & CTA */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="card text-center">
            <TrendingUp className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <p className="text-3xl font-extrabold text-gray-900">{gaps.length}</p>
            <p className="text-sm text-gray-500">Skills to improve</p>
          </div>
          <div className="card text-center">
            <AlertTriangle className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <p className="text-3xl font-extrabold text-gray-900">
              {gaps.filter(g => g.gap >= 40).length}
            </p>
            <p className="text-sm text-gray-500">Critical gaps</p>
          </div>
          <div className="card flex flex-col items-center justify-center gap-3">
            <BookOpen className="w-8 h-8 text-green-600" />
            <p className="text-sm text-gray-600 text-center">Ready to close these gaps?</p>
            <Link id="go-to-roadmap-btn" to="/roadmap" className="btn-primary py-2 text-sm">
              View Learning Roadmap <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
