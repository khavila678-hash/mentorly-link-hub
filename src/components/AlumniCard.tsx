import { motion } from 'framer-motion';
import { ProfileAvatar } from './ProfileAvatar';
import type { AlumniProfile } from '@/lib/mock-data';
import { useNavigate } from 'react-router-dom';

interface AlumniCardProps {
  profile: AlumniProfile;
  index?: number;
}

export function AlumniCard({ profile, index = 0 }: AlumniCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.2, 0, 0, 1], delay: index * 0.05 }}
      whileHover={{ y: -2 }}
      onClick={() => navigate(`/alumni/${profile.id}`)}
      className="bg-card rounded-xl shadow-card hover:shadow-card-hover transition-shadow cursor-pointer p-5 flex flex-col gap-4"
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <ProfileAvatar name={profile.name} size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-foreground truncate">{profile.name}</h3>
          <p className="text-sm text-muted-foreground truncate">{profile.jobTitle}</p>
          <p className="text-sm text-muted-foreground truncate">{profile.company}</p>
        </div>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5">
        {profile.skills.slice(0, 3).map(skill => (
          <span key={skill} className="text-xs font-medium px-2.5 py-1 rounded-md bg-accent text-accent-foreground">
            {skill}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center gap-2 pt-1">
        {profile.available ? (
          <>
            <span className="w-2 h-2 rounded-full bg-success shrink-0" />
            <span className="text-xs text-muted-foreground">Available for {profile.callsPerMonth} calls/mo</span>
          </>
        ) : (
          <>
            <span className="w-2 h-2 rounded-full bg-muted-foreground/40 shrink-0" />
            <span className="text-xs text-muted-foreground">Not available at this time</span>
          </>
        )}
      </div>
    </motion.div>
  );
}
