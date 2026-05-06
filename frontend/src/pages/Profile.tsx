import { useState } from 'react';
import { User, Mail, MapPin, Briefcase, GitFork, Link2, Save, Camera } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import insforge from '../lib/insforge';

export default function Profile() {
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: user?.profile?.name ?? '',
    bio: '',
    targetRole: '',
    city: '',
    education: '',
    experience: '',
    linkedin: '',
    github: '',
  });

  const handleChange = (field: string, value: string) =>
    setForm(f => ({ ...f, [field]: value }));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await insforge.auth.setProfile({
      name: form.name,
      bio: form.bio,
      target_role: form.targetRole,
      city: form.city,
      education: form.education,
      experience: form.experience,
      linkedin_url: form.linkedin,
      github_url: form.github,
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const initials = form.name
    ? form.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : user?.email?.[0]?.toUpperCase() ?? 'U';

  return (
    <div className="min-h-screen bg-surface-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Profile Settings</h1>
          <p className="text-gray-500 mt-1">Keep your profile up to date for better job matches.</p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Avatar */}
          <div className="card flex items-center gap-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-blue-gradient flex items-center justify-center text-white text-2xl font-extrabold shadow-blue">
                {initials}
              </div>
              <button type="button" className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full border-2 border-gray-100 flex items-center justify-center shadow-sm hover:bg-gray-50">
                <Camera className="w-3.5 h-3.5 text-gray-500" />
              </button>
            </div>
            <div>
              <p className="font-bold text-gray-900 text-lg">{form.name || user?.email}</p>
              <p className="text-sm text-gray-500">{user?.email}</p>
              <span className={`badge mt-2 ${user?.emailVerified ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                {user?.emailVerified ? '✓ Verified' : '⚠ Unverified'}
              </span>
            </div>
          </div>

          {/* Basic Info */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
              <User className="w-5 h-5 text-primary-600" /> Basic Information
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  id="profile-name"
                  type="text"
                  value={form.name}
                  onChange={e => handleChange('name', e.target.value)}
                  className="input-field"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="email" value={user?.email ?? ''} disabled className="input-field pl-10 bg-gray-50 text-gray-400 cursor-not-allowed" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="profile-city"
                    type="text"
                    value={form.city}
                    onChange={e => handleChange('city', e.target.value)}
                    className="input-field pl-10"
                    placeholder="Bangalore"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Target Role</label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="profile-target-role"
                    type="text"
                    value={form.targetRole}
                    onChange={e => handleChange('targetRole', e.target.value)}
                    className="input-field pl-10"
                    placeholder="Frontend Developer"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                <textarea
                  id="profile-bio"
                  value={form.bio}
                  onChange={e => handleChange('bio', e.target.value)}
                  className="input-field min-h-[80px] resize-none"
                  placeholder="Tell us about yourself…"
                />
              </div>
            </div>
          </div>

          {/* Education & Experience */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-5">Education & Experience</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Education</label>
                <input
                  id="profile-education"
                  type="text"
                  value={form.education}
                  onChange={e => handleChange('education', e.target.value)}
                  className="input-field"
                  placeholder="B.Tech Computer Science, IIT Bombay, 2025"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                <textarea
                  id="profile-experience"
                  value={form.experience}
                  onChange={e => handleChange('experience', e.target.value)}
                  className="input-field min-h-[80px] resize-none"
                  placeholder="Intern @ Google Summer 2024 — built React dashboard..."
                />
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-5">Social Links</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn</label>
                <div className="relative">
                  <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-600" />
                  <input
                    id="profile-linkedin"
                    type="url"
                    value={form.linkedin}
                    onChange={e => handleChange('linkedin', e.target.value)}
                    className="input-field pl-10"
                    placeholder="https://linkedin.com/in/yourname"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">GitHub</label>
                <div className="relative">
                  <GitFork className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-700" />
                  <input
                    id="profile-github"
                    type="url"
                    value={form.github}
                    onChange={e => handleChange('github', e.target.value)}
                    className="input-field pl-10"
                    placeholder="https://github.com/yourusername"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Save */}
          <div className="flex items-center gap-4">
            <button
              id="save-profile-btn"
              type="submit"
              disabled={saving}
              className="btn-primary"
            >
              {saving
                ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                : <Save className="w-5 h-5" />
              }
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
            {saved && (
              <span className="text-green-600 text-sm font-semibold flex items-center gap-1">
                ✓ Profile saved!
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
