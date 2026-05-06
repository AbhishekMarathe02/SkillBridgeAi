import { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle, X, AlertCircle, Zap, TrendingUp } from 'lucide-react';
import insforge from '../lib/insforge';
import { useAuth } from '../context/AuthContext';

const mockAnalysis = {
  ats_score: 78,
  skills: [
    { name: 'Python', confidence: 92 },
    { name: 'Machine Learning', confidence: 85 },
    { name: 'SQL', confidence: 80 },
    { name: 'React', confidence: 74 },
    { name: 'Communication', confidence: 68 },
    { name: 'Docker', confidence: 55 },
  ],
  strengths: [
    'Strong Python proficiency with hands-on ML projects',
    'Clear project descriptions with quantified impact',
    'Good educational background in Computer Science',
  ],
  improvements: [
    'Add more keywords: "REST API", "CI/CD", "Agile"',
    'Quantify achievements — use percentages and numbers',
    'Include a professional summary section',
    'Add links to GitHub or portfolio projects',
  ],
};

export default function ResumeUpload() {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [analysis, setAnalysis] = useState<typeof mockAnalysis | null>(null);
  const [error, setError] = useState('');
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDrag(false);
    const f = e.dataTransfer.files[0];
    if (f?.type === 'application/pdf') setFile(f);
    else setError('Please upload a PDF file.');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f?.type === 'application/pdf') { setFile(f); setError(''); }
    else setError('Please upload a PDF file.');
  };

  const handleUpload = async () => {
    if (!file || !user) return;
    setUploading(true); setError('');
    try {
      // Upload to InsForge storage
      await insforge.storage.from('resumes').upload(`${user.id}/${Date.now()}_${file.name}`, file);
      // Simulate AI analysis (in real app, call FastAPI)
      await new Promise(r => setTimeout(r, 1500));
      setAnalysis(mockAnalysis);
    } catch (err) {
      setError('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const atsColor = analysis
    ? analysis.ats_score >= 80 ? 'text-green-600' : analysis.ats_score >= 60 ? 'text-orange-500' : 'text-red-500'
    : '';

  return (
    <div className="min-h-screen bg-surface-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Resume Analyzer</h1>
          <p className="text-gray-500 mt-1">Upload your PDF resume and get AI-powered skill extraction and ATS feedback.</p>
        </div>

        {!analysis ? (
          <div className="grid md:grid-cols-2 gap-8 animate-slide-up">
            {/* Upload Zone */}
            <div className="card">
              <div
                id="drop-zone"
                onDragOver={e => { e.preventDefault(); setDrag(true); }}
                onDragLeave={() => setDrag(false)}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200 ${
                  drag ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-primary-400 hover:bg-primary-50'
                }`}
              >
                <input ref={inputRef} type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-8 h-8 text-primary-600" />
                </div>
                {file ? (
                  <div>
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <FileText className="w-5 h-5 text-primary-600" />
                      <span className="font-semibold text-gray-900 text-sm">{file.name}</span>
                      <button onClick={e => { e.stopPropagation(); setFile(null); }} className="text-gray-400 hover:text-red-500">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(0)} KB</p>
                  </div>
                ) : (
                  <>
                    <p className="font-semibold text-gray-700 mb-1">Drop your resume here</p>
                    <p className="text-sm text-gray-400">or click to browse — PDF only, max 5MB</p>
                  </>
                )}
              </div>

              {error && (
                <div className="mt-3 flex items-center gap-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}

              <button
                id="upload-analyze-btn"
                onClick={handleUpload}
                disabled={!file || uploading}
                className="btn-primary w-full justify-center mt-6"
              >
                {uploading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Analyzing Resume…
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Analyze My Resume
                  </>
                )}
              </button>
            </div>

            {/* Tips */}
            <div className="space-y-4">
              <div className="card bg-primary-600 text-white">
                <h3 className="font-bold text-lg mb-2">What you'll get</h3>
                {[
                  'Extracted skill list with confidence scores',
                  'ATS friendliness score (0–100)',
                  'Strengths and areas to improve',
                  'Keywords missing from your resume',
                ].map(item => (
                  <div key={item} className="flex items-start gap-2 mt-2 text-blue-100 text-sm">
                    <CheckCircle className="w-4 h-4 text-white flex-shrink-0 mt-0.5" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="card">
                <h3 className="font-bold text-gray-900 mb-3">Tips for best results</h3>
                {[
                  'Use a single-column format for best parsing',
                  'Include a skills section with explicit technology names',
                  'Avoid tables, images, or complex layouts',
                  'Keep it to 1–2 pages max',
                ].map(tip => (
                  <div key={tip} className="flex items-start gap-2 mt-2 text-gray-600 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0 mt-1.5" />
                    {tip}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-slide-up">
            {/* ATS Score */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="card flex flex-col items-center text-center">
                <p className="text-sm font-semibold text-gray-500 mb-2">ATS Score</p>
                <div className="relative w-28 h-28">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#e0e9ff" strokeWidth="10" />
                    <circle
                      cx="50" cy="50" r="40" fill="none"
                      stroke="#1a56db" strokeWidth="10"
                      strokeDasharray={`${analysis.ats_score * 2.51} 251`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className={`text-2xl font-extrabold ${atsColor}`}>{analysis.ats_score}</span>
                  </div>
                </div>
                <p className={`mt-2 text-sm font-semibold ${atsColor}`}>
                  {analysis.ats_score >= 80 ? 'Excellent' : analysis.ats_score >= 60 ? 'Good' : 'Needs Work'}
                </p>
              </div>

              <div className="card md:col-span-2">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary-600" /> Extracted Skills
                </h3>
                <div className="space-y-3">
                  {analysis.skills.map(s => (
                    <div key={s.name}>
                      <div className="flex justify-between mb-1 text-sm">
                        <span className="font-medium text-gray-700">{s.name}</span>
                        <span className="font-bold text-primary-600">{s.confidence}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-gradient rounded-full" style={{ width: `${s.confidence}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Strengths & Improvements */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card border-l-4 border-green-500">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" /> Strengths
                </h3>
                <ul className="space-y-2">
                  {analysis.strengths.map(s => (
                    <li key={s} className="flex items-start gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0 mt-1.5" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card border-l-4 border-orange-400">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-orange-400" /> Improvements
                </h3>
                <ul className="space-y-2">
                  {analysis.improvements.map(s => (
                    <li key={s} className="flex items-start gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0 mt-1.5" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={() => { setAnalysis(null); setFile(null); }}
              className="btn-outline"
            >
              Upload Another Resume
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
