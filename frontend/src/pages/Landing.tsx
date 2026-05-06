import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Brain, Target, Map, FileText, BarChart3, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const features = [
  { icon: FileText, title: 'Resume Analyzer', desc: 'AI-powered skill extraction with ATS scoring and improvement suggestions.', color: 'bg-blue-100 text-blue-600' },
  { icon: Brain, title: 'Skill Assessment', desc: 'MCQ modules on aptitude, coding, and communication — get your skill vector.', color: 'bg-purple-100 text-purple-600' },
  { icon: Target, title: 'AI Job Matching', desc: 'Cosine similarity engine ranks jobs by your actual skill compatibility.', color: 'bg-green-100 text-green-600' },
  { icon: BarChart3, title: 'Skill Gap Analysis', desc: 'Pinpoint exactly what\'s missing for your target role with visual charts.', color: 'bg-orange-100 text-orange-600' },
  { icon: Map, title: 'Learning Roadmap', desc: '30/60/90-day personalised plans with curated resources from top platforms.', color: 'bg-pink-100 text-pink-600' },
  { icon: Star, title: 'Progress Tracker', desc: 'Dashboard tracking employability score, skill growth, and interview readiness.', color: 'bg-teal-100 text-teal-600' },
];

const steps = [
  { step: '01', title: 'Upload Your Resume', desc: 'Our AI parses your PDF and extracts your skill profile automatically.' },
  { step: '02', title: 'Take Assessments', desc: 'Validate skills through curated MCQ and coding challenges.' },
  { step: '03', title: 'Get Matched & Grow', desc: 'See ranked job matches, identify gaps, and follow your personalized roadmap.' },
];

const stats = [
  { value: '95%', label: 'Match Accuracy' },
  { value: '10K+', label: 'Jobs Indexed' },
  { value: '30s', label: 'Resume Analysis' },
  { value: '5K+', label: 'Students Placed' },
];

export default function Landing() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div className="animate-slide-up">
              <div className="badge-blue mb-6 inline-flex">
                <span className="w-2 h-2 rounded-full bg-primary-600 animate-pulse-slow" />
                Skills &gt; Degrees
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Bridge the Gap Between Your Talent and{' '}
                <span className="text-gradient">Industry Opportunity</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl leading-relaxed">
                AI-powered matching that prioritizes your actual skills over GPA or college tier.
                Transform your potential into verifiable readiness for top tech roles.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  id="hero-cta-btn"
                  onClick={() => navigate(user ? '/resume' : '/auth?mode=signup')}
                  className="btn-primary text-base"
                >
                  Get Started — Analyze My Resume
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  id="hero-roadmap-btn"
                  onClick={() => navigate(user ? '/roadmap' : '/auth')}
                  className="btn-secondary text-base"
                >
                  View Sample Roadmap
                </button>
              </div>
              <div className="mt-8 flex items-center gap-6">
                {['No credit card', 'Free for students', 'Instant results'].map(item => (
                  <div key={item} className="flex items-center gap-1.5 text-sm text-gray-500">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Visual */}
            <div className="relative hidden lg:block animate-float">
              <div className="relative w-full h-96">
                {/* Main card */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-80 h-72 bg-white rounded-3xl shadow-card border border-gray-100 p-6 relative">
                    {/* AI Active badge */}
                    <div className="absolute -top-3 right-8 badge-blue px-3 py-1.5 shadow-soft">
                      <span className="w-2 h-2 rounded-full bg-green-500" />
                      AI ACTIVE
                    </div>
                    {/* Skill list */}
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Detected Skills</p>
                      {['Python', 'Data Analysis', 'Machine Learning', 'Communication'].map((skill, i) => (
                        <div key={skill} className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 rounded-full bg-primary-500" />
                          <span className="text-sm text-gray-700">{skill}</span>
                          <div className="ml-auto w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-gradient rounded-full"
                              style={{ width: `${[82, 75, 68, 60][i]}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Match score card */}
                <div className="absolute right-0 top-4 card p-4 w-36 animate-pulse-slow">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full border-4 border-primary-600 flex items-center justify-center mb-2">
                      <span className="text-xl font-extrabold text-primary-600">95%</span>
                    </div>
                    <p className="text-xs font-semibold text-gray-700 text-center">Match Score</p>
                    <p className="text-xs text-green-600 font-medium mt-1">Excellent Match!</p>
                    <button className="mt-2 text-xs bg-primary-600 text-white px-3 py-1 rounded-lg w-full">View Role</button>
                  </div>
                </div>

                {/* Floating dots */}
                <div className="absolute left-4 bottom-8 w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary-600 py-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(stat => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-extrabold text-white">{stat.value}</p>
                <p className="text-primary-200 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-surface-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading">How it Works</h2>
          <p className="section-sub">A systematic approach to career acceleration</p>
          <div className="mt-14 grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.step} className="relative">
                <div className="card hover:shadow-blue hover:-translate-y-1 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <span className="text-white font-extrabold text-lg">{step.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 -right-4 text-gray-200 text-2xl font-bold z-10">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading">Everything You Need to Land Your Dream Role</h2>
          <p className="section-sub">Six powerful tools in one unified platform</p>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <div key={f.title} className="card group hover:shadow-blue hover:-translate-y-1">
                <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-gradient">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">Ready to Bridge the Gap?</h2>
          <p className="text-blue-100 text-lg mb-8">Join thousands of students who found their perfect role through skills-first matching.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={user ? '/resume' : '/auth?mode=signup'}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-gray-50 transition-all shadow-lg"
            >
              Start for Free <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-gradient rounded-lg flex items-center justify-center">
              <Target className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold">SkillBridge AI</span>
          </div>
          <p className="text-gray-400 text-sm text-center">
            Built with the belief that your skills define your potential — not where you studied.
          </p>
          <p className="text-gray-500 text-xs">© 2025 SkillBridge AI</p>
        </div>
      </footer>
    </div>
  );
}
