import React, { createContext, useContext, useState, useCallback } from 'react';
import { mockRequests, type MentorshipRequest } from './mock-data';

interface RequestsContextType {
  requests: MentorshipRequest[];
  sendRequest: (req: Omit<MentorshipRequest, 'id' | 'createdAt' | 'status'>) => void;
  updateStatus: (id: string, status: 'accepted' | 'rejected') => void;
  getRequestsForAlumni: (alumniId: string) => MentorshipRequest[];
  getRequestsForStudent: (studentId: string) => MentorshipRequest[];
}

const RequestsContext = createContext<RequestsContextType | null>(null);

export function RequestsProvider({ children }: { children: React.ReactNode }) {
  const [requests, setRequests] = useState<MentorshipRequest[]>(mockRequests);

  const sendRequest = useCallback((req: Omit<MentorshipRequest, 'id' | 'createdAt' | 'status'>) => {
    setRequests(prev => [...prev, {
      ...req, id: `r${Date.now()}`, status: 'pending', createdAt: new Date().toISOString(),
    }]);
  }, []);

  const updateStatus = useCallback((id: string, status: 'accepted' | 'rejected') => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  }, []);

  const getRequestsForAlumni = useCallback((alumniId: string) => {
    return requests.filter(r => r.alumniId === alumniId);
  }, [requests]);

  const getRequestsForStudent = useCallback((studentId: string) => {
    return requests.filter(r => r.studentId === studentId);
  }, [requests]);

  return (
    <RequestsContext.Provider value={{ requests, sendRequest, updateStatus, getRequestsForAlumni, getRequestsForStudent }}>
      {children}
    </RequestsContext.Provider>
  );
}

export function useRequests() {
  const ctx = useContext(RequestsContext);
  if (!ctx) throw new Error('useRequests must be used within RequestsProvider');
  return ctx;
}
