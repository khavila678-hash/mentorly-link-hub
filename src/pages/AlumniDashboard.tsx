import { useAuth } from '@/lib/auth-context';
import { useRequests } from '@/lib/requests-context';
import { RequestCard } from '@/components/RequestCard';
import { motion } from 'framer-motion';
import { Inbox, CheckCircle2, Clock } from 'lucide-react';
import { toast } from 'sonner';

export default function AlumniDashboard() {
  const { user } = useAuth();
  const { getRequestsForAlumni, updateStatus } = useRequests();

  // Default to showing requests for the mock alumni user u1
  const requests = getRequestsForAlumni(user?.role === 'alumni' ? user.id : 'u1');
  const pending = requests.filter(r => r.status === 'pending');
  const resolved = requests.filter(r => r.status !== 'pending');

  const handleAccept = (id: string) => {
    updateStatus(id, 'accepted');
    toast.success('Request accepted');
  };

  const handleReject = (id: string) => {
    updateStatus(id, 'rejected');
    toast('Request declined', { description: 'The student has been notified.' });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your mentorship requests</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl shadow-card p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">{pending.length}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-card rounded-xl shadow-card p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">{resolved.length}</p>
                <p className="text-xs text-muted-foreground">Resolved</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Pending */}
        {pending.length > 0 && (
          <div className="mb-8">
            <p className="label-text mb-3">Pending Requests</p>
            <div className="space-y-3">
              {pending.map(r => (
                <RequestCard key={r.id} request={r} perspective="alumni" onAccept={handleAccept} onReject={handleReject} />
              ))}
            </div>
          </div>
        )}

        {/* Resolved */}
        {resolved.length > 0 && (
          <div>
            <p className="label-text mb-3">Past Requests</p>
            <div className="space-y-3">
              {resolved.map(r => (
                <RequestCard key={r.id} request={r} perspective="alumni" />
              ))}
            </div>
          </div>
        )}

        {requests.length === 0 && (
          <div className="text-center py-20">
            <Inbox className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
            <p className="text-muted-foreground">No mentorship requests yet</p>
            <p className="text-sm text-muted-foreground mt-1">When students reach out, their requests will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
