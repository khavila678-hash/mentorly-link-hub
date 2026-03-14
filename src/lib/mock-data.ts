export interface User {
  id: string;
  name: string;
  email: string;
  role: 'alumni' | 'student';
}

export interface AlumniProfile {
  id: string;
  userId: string;
  name: string;
  education: string;
  company: string;
  jobTitle: string;
  experience: number;
  skills: string[];
  industry: string;
  bio: string;
  profilePhoto?: string;
  available: boolean;
  callsPerMonth: number;
}

export interface MentorshipRequest {
  id: string;
  studentId: string;
  studentName: string;
  alumniId: string;
  alumniName: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export const alumniProfiles: AlumniProfile[] = [
  {
    id: '1', userId: 'u1', name: 'Sarah Chen', education: 'MIT — Computer Science',
    company: 'Google', jobTitle: 'Senior Product Manager', experience: 8,
    skills: ['Product Strategy', 'Data Analytics', 'User Research'], industry: 'Technology',
    bio: 'Passionate about building products that scale. Led teams shipping features to 1B+ users. MIT alum dedicated to helping the next generation navigate tech careers.',
    available: true, callsPerMonth: 3,
  },
  {
    id: '2', userId: 'u2', name: 'James Rodriguez', education: 'Stanford — MBA',
    company: 'McKinsey & Company', jobTitle: 'Associate Partner', experience: 12,
    skills: ['Management Consulting', 'Strategy', 'Operations'], industry: 'Consulting',
    bio: 'Strategy consultant turned partner. I help students break into consulting and navigate the case interview process with confidence.',
    available: true, callsPerMonth: 2,
  },
  {
    id: '3', userId: 'u3', name: 'Priya Sharma', education: 'Harvard — Finance',
    company: 'Goldman Sachs', jobTitle: 'Vice President', experience: 10,
    skills: ['Investment Banking', 'Financial Modeling', 'M&A'], industry: 'Finance',
    bio: 'Finance professional with a decade of experience in M&A and capital markets. Committed to increasing diversity in finance.',
    available: true, callsPerMonth: 2,
  },
  {
    id: '4', userId: 'u4', name: 'Michael Park', education: 'Carnegie Mellon — AI/ML',
    company: 'OpenAI', jobTitle: 'Research Scientist', experience: 6,
    skills: ['Machine Learning', 'NLP', 'Python'], industry: 'Artificial Intelligence',
    bio: 'Researcher working on large language models. Previously at DeepMind. Happy to chat about ML research careers and PhD applications.',
    available: true, callsPerMonth: 4,
  },
  {
    id: '5', userId: 'u5', name: 'Elena Vasquez', education: 'Wharton — Marketing',
    company: 'Nike', jobTitle: 'Director of Brand Strategy', experience: 14,
    skills: ['Brand Strategy', 'Consumer Insights', 'Digital Marketing'], industry: 'Consumer Goods',
    bio: 'Brand strategist who has led campaigns for Nike, Pepsi, and Unilever. I love mentoring students who want to build iconic brands.',
    available: false, callsPerMonth: 0,
  },
  {
    id: '6', userId: 'u6', name: 'David Kim', education: 'Berkeley — Electrical Engineering',
    company: 'Tesla', jobTitle: 'Staff Engineer', experience: 9,
    skills: ['Hardware Design', 'Embedded Systems', 'Robotics'], industry: 'Automotive / Energy',
    bio: 'Building the future of sustainable energy at Tesla. Passionate about mentoring engineers who want to work on hardware that matters.',
    available: true, callsPerMonth: 2,
  },
];

export const mockRequests: MentorshipRequest[] = [
  {
    id: 'r1', studentId: 's1', studentName: 'Alex Turner', alumniId: '1', alumniName: 'Sarah Chen',
    message: 'Hi Sarah, I am a junior studying CS and would love to learn about your journey into product management at Google. Could we schedule a 30-minute call?',
    status: 'pending', createdAt: '2026-03-12T10:00:00Z',
  },
  {
    id: 'r2', studentId: 's2', studentName: 'Maria Santos', alumniId: '1', alumniName: 'Sarah Chen',
    message: 'I am interested in transitioning from engineering to PM. Would love your advice on making this switch.',
    status: 'accepted', createdAt: '2026-03-10T14:30:00Z',
  },
  {
    id: 'r3', studentId: 's1', studentName: 'Alex Turner', alumniId: '2', alumniName: 'James Rodriguez',
    message: 'Hi James, I am preparing for consulting interviews and would really appreciate some guidance on case prep.',
    status: 'pending', createdAt: '2026-03-13T09:00:00Z',
  },
];
