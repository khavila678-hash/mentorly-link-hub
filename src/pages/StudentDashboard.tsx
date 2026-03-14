import { useAuth } from '@/lib/auth-context';
import { useRequests } from '@/lib/requests-context';
import { RequestCard } from '@/components/RequestCard';
import { motion } from 'framer-motion';
import { Send, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StudentDashboard() {
  const { user } = useAuth();
  const { getRequestsForStudent } = useRequests();

  const requests = getRequestsForStudent(user?.id || 's1');
  const pending = requests.filter(r => r.status === 'pending');
  const accepted = requests.filter(r => r.status === 'accepted');
  const rejected = requests.filter(r => r.status === 'rejected');

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">Track your mentorship requests</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: Clock, count: pending.length, label: 'Pending', color: 'text-warning', bg: 'bg-warning/10' },
            { icon: CheckCircle2, count: accepted.length, label: 'Accepted', color: 'text-success', bg: 'bg-success/10' },
            { icon: XCircle, count: rejected.length, label: 'Declined', color: 'text-destructive', bg: 'bg-destructive/10' },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="bg-card rounded-xl shadow-card p-5">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">{stat.count}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Requests */}
        {requests.length > 0 ? (
          <div>
            <p className="label-text mb-3">Your Requests</p>
            <div className="space-y-3">
              {requests.map(r => (
                <RequestCard key={r.id} request={r} perspective="student" />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <Send className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
            <p className="text-muted-foreground">No requests sent yet</p>
            <p className="text-sm text-muted-foreground mt-1 mb-4">
              Browse the alumni directory to find a mentor and send your first request.
            </p>
            <Link
              to="/directory"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg shadow-card hover:opacity-90 transition-all active:scale-[0.98]"
            >
              Browse Alumni
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
