import { useState } from 'react';
import { MapPin, Briefcase, DollarSign, Star, Filter, Search, ChevronRight, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const jobs = [
  {
    id: 1, title: 'Frontend Developer', company: 'TechCorp India', location: 'Bangalore', type: 'Full-time',
    salary: '₹8–12 LPA', match: 92, tags: ['React', 'TypeScript', 'CSS'],
    desc: 'Build modern, responsive React applications for millions of users.',
    reason: 'Strong React & TypeScript match. CSS slightly below threshold.',
  },
  {
    id: 2, title: 'Data Analyst', company: 'DataInsights Co', location: 'Remote', type: 'Full-time',
    salary: '₹6–10 LPA', match: 84, tags: ['Python', 'SQL', 'Excel'],
    desc: 'Analyze business data and generate actionable insights for leadership.',
    reason: 'Good Python and SQL. Missing advanced statistical analysis experience.',
  },
  {
    id: 3, title: 'ML Engineer', company: 'AI Ventures', location: 'Hyderabad', type: 'Full-time',
    salary: '₹12–20 LPA', match: 77, tags: ['Python', 'TensorFlow', 'Docker'],
    desc: 'Build and deploy production-grade machine learning pipelines.',
    reason: 'Solid ML foundation. Docker and MLOps skills need improvement.',
  },
  {
    id: 4, title: 'Backend Developer', company: 'StartupX', location: 'Mumbai', type: 'Full-time',
    salary: '₹9–15 LPA', match: 71, tags: ['Node.js', 'PostgreSQL', 'REST APIs'],
    desc: 'Design and build scalable REST APIs for a fast-growing fintech startup.',
    reason: 'Good REST API understanding. Node.js and DB optimization gaps.',
  },
  {
    id: 5, title: 'Product Manager', company: 'Growthly', location: 'Delhi', type: 'Full-time',
    salary: '₹10–18 LPA', match: 65, tags: ['Strategy', 'Communication', 'Agile'],
    desc: 'Drive product strategy and roadmap for a B2B SaaS platform.',
    reason: 'Communication skills strong. Product strategy experience limited.',
  },
];

function matchColor(score: number) {
  if (score >= 85) return 'bg-green-100 text-green-700 border-green-200';
  if (score >= 70) return 'bg-blue-100 text-blue-700 border-blue-200';
  return 'bg-orange-100 text-orange-700 border-orange-200';
}

export default function JobMatches() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered = jobs.filter(j =>
    (j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase()) ||
      j.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))) &&
    (typeFilter === 'All' || j.type === typeFilter)
  );

  return (
    <div className="min-h-screen bg-surface-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Job Matches</h1>
          <p className="text-gray-500 mt-1">Ranked by your skill compatibility score</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              id="job-search"
              type="text"
              placeholder="Search jobs, companies, skills…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            {['All', 'Full-time', 'Remote'].map(t => (
              <button
                key={t}
                id={`filter-${t.toLowerCase()}`}
                onClick={() => setTypeFilter(t)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  typeFilter === t
                    ? 'bg-primary-600 text-white shadow-blue'
                    : 'bg-white border border-gray-100 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-500 mb-4">{filtered.length} matches found</p>

        {/* Job Cards */}
        <div className="space-y-4">
          {filtered.map((job, i) => (
            <div
              key={job.id}
              className={`card hover:shadow-blue transition-all ${expanded === job.id ? 'border-primary-200' : ''}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="flex items-start gap-4">
                {/* Company logo placeholder */}
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-6 h-6 text-primary-600" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{job.title}</h3>
                      <p className="text-gray-500 text-sm">{job.company}</p>
                    </div>
                    <div className={`badge border ${matchColor(job.match)} px-3 py-1.5 text-sm font-bold flex-shrink-0`}>
                      <Star className="w-3.5 h-3.5" />
                      {job.match}% Match
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job.location}</span>
                    <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" />{job.type}</span>
                    <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" />{job.salary}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {job.tags.map(tag => (
                      <span key={tag} className="badge-blue">{tag}</span>
                    ))}
                  </div>

                  {expanded === job.id && (
                    <div className="mt-4 space-y-3 animate-fade-in">
                      <p className="text-sm text-gray-700">{job.desc}</p>
                      <div className="p-3 rounded-xl bg-primary-50 border border-primary-100">
                        <p className="text-xs font-semibold text-primary-700 mb-1">AI Match Reason</p>
                        <p className="text-xs text-gray-700">{job.reason}</p>
                      </div>
                      <div className="flex gap-3 mt-2">
                        <button
                          id={`apply-${job.id}`}
                          className="btn-primary py-2 px-5 text-sm"
                        >
                          Apply Now <ChevronRight className="w-4 h-4" />
                        </button>
                        <Link
                          to="/gap"
                          className="btn-outline py-2 px-5 text-sm"
                        >
                          View Skill Gap
                        </Link>
                      </div>
                    </div>
                  )}

                  <button
                    id={`expand-job-${job.id}`}
                    onClick={() => setExpanded(expanded === job.id ? null : job.id)}
                    className="mt-3 text-xs font-semibold text-primary-600 hover:underline flex items-center gap-1"
                  >
                    {expanded === job.id ? 'Show less' : 'View details'}
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform ${expanded === job.id ? 'rotate-90' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
