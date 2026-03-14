import { useParams, useNavigate } from 'react-router-dom';
import { alumniProfiles } from '@/lib/mock-data';
import { useAuth } from '@/lib/auth-context';
import { useRequests } from '@/lib/requests-context';
import { ProfileAvatar } from '@/components/ProfileAvatar';
import { motion } from 'framer-motion';
import { ArrowLeft, Briefcase, GraduationCap, Clock, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function AlumniProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { sendRequest } = useRequests();
  const [message, setMessage] = useState('');
  const [showRequestForm, setShowRequestForm] = useState(false);

  const profile = alumniProfiles.find(p => p.id === id);

  if (!profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Alumni profile not found.</p>
      </div>
    );
  }

  const handleSendRequest = () => {
    if (!message.trim()) return;
    if (!user) {
      navigate('/auth');
      return;
    }
    sendRequest({
      studentId: user.id,
      studentName: user.name,
      alumniId: profile.id,
      alumniName: profile.name,
      message: message.trim(),
    });
    toast.success('Request sent', { description: `Your mentorship request has been sent to ${profile.name}.` });
    setMessage('');
    setShowRequestForm(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        {/* Back */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
          className="space-y-6"
        >
          {/* Profile header */}
          <div className="bg-card rounded-xl shadow-card p-6">
            <div className="flex items-start gap-4">
              <ProfileAvatar name={profile.name} size="xl" />
              <div className="min-w-0 flex-1">
                <h1 className="text-xl font-semibold text-foreground">{profile.name}</h1>
                <p className="text-muted-foreground">{profile.jobTitle}</p>
                <div className="flex flex-wrap gap-3 mt-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" />{profile.company}</span>
                  <span className="flex items-center gap-1"><GraduationCap className="w-3.5 h-3.5" />{profile.education}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{profile.experience} years</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{profile.industry}</span>
                </div>
              </div>
            </div>

            {/* Availability */}
            <div className="mt-4 flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${profile.available ? 'bg-success' : 'bg-muted-foreground/40'}`} />
              <span className="text-sm text-muted-foreground">
                {profile.available ? `Available for ${profile.callsPerMonth} calls/mo` : 'Not available at this time'}
              </span>
            </div>
          </div>

          {/* Professional Narrative */}
          <div className="bg-card rounded-xl shadow-card p-6">
            <p className="label-text mb-3">Professional Narrative</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{profile.bio}</p>
          </div>

          {/* Skills */}
          <div className="bg-card rounded-xl shadow-card p-6">
            <p className="label-text mb-3">Expertise</p>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map(skill => (
                <span key={skill} className="text-sm font-medium px-3 py-1.5 rounded-lg bg-accent text-accent-foreground">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Request Form (sticky on mobile) */}
          {profile.available && user?.role === 'student' && (
            <div className="bg-card rounded-xl shadow-card p-6">
              {!showRequestForm ? (
                <button
                  onClick={() => setShowRequestForm(true)}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-primary text-primary-foreground font-medium rounded-lg shadow-card hover:opacity-90 transition-all active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" /> Request Mentorship
                </button>
              ) : (
                <div className="space-y-3">
                  <p className="label-text">Send a mentorship request</p>
                  <textarea
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Introduce yourself and explain what you'd like to learn..."
                    rows={4}
                    maxLength={500}
                    className="w-full px-3 py-2.5 rounded-lg bg-muted text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{message.length}/500</span>
                    <div className="flex gap-2">
                      <button onClick={() => setShowRequestForm(false)} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                        Cancel
                      </button>
                      <button
                        onClick={handleSendRequest}
                        disabled={!message.trim()}
                        className="px-5 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg shadow-card hover:opacity-90 transition-all active:scale-[0.98] disabled:opacity-50"
                      >
                        Send Request
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {!isAuthenticated && profile.available && (
            <div className="bg-card rounded-xl shadow-card p-6 text-center">
              <p className="text-sm text-muted-foreground mb-3">Sign in as a student to request mentorship</p>
              <button
                onClick={() => navigate('/auth')}
                className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg shadow-card hover:opacity-90 transition-all active:scale-[0.98]"
              >
                Sign In
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
