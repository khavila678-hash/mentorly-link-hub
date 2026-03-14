import { motion } from 'framer-motion';
import type { MentorshipRequest } from '@/lib/mock-data';
import { ProfileAvatar } from './ProfileAvatar';
import { Clock, CheckCircle2, XCircle } from 'lucide-react';

interface RequestCardProps {
  request: MentorshipRequest;
  perspective: 'alumni' | 'student';
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
}

const statusConfig = {
  pending: { label: 'Pending', icon: Clock, className: 'bg-warning/10 text-warning' },
  accepted: { label: 'Accepted', icon: CheckCircle2, className: 'bg-success/10 text-success' },
  rejected: { label: 'Declined', icon: XCircle, className: 'bg-destructive/10 text-destructive' },
};

export function RequestCard({ request, perspective, onAccept, onReject }: RequestCardProps) {
  const status = statusConfig[request.status];
  const StatusIcon = status.icon;
  const displayName = perspective === 'alumni' ? request.studentName : request.alumniName;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
      className="bg-card rounded-xl shadow-card p-5 space-y-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <ProfileAvatar name={displayName} size="md" />
          <div>
            <p className="font-semibold text-sm text-foreground">{displayName}</p>
            <p className="text-xs text-muted-foreground">
              {new Date(request.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${status.className}`}>
          <StatusIcon className="w-3.5 h-3.5" />
          {status.label}
        </div>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">{request.message}</p>

      {perspective === 'alumni' && request.status === 'pending' && (
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => onAccept?.(request.id)}
            className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg shadow-card hover:opacity-90 transition-all active:scale-[0.98]"
          >
            Accept
          </button>
          <button
            onClick={() => onReject?.(request.id)}
            className="px-4 py-2 bg-muted text-muted-foreground text-sm font-medium rounded-lg hover:bg-muted/80 transition-colors"
          >
            Decline
          </button>
        </div>
      )}
    </motion.div>
  );
}
