import { useState, useMemo } from 'react';
import { alumniProfiles } from '@/lib/mock-data';
import { AlumniCard } from '@/components/AlumniCard';
import { Search, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';

const industries = [...new Set(alumniProfiles.map(p => p.industry))];
const companies = [...new Set(alumniProfiles.map(p => p.company))];

export default function Directory() {
  const [query, setQuery] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return alumniProfiles.filter(p => {
      const q = query.toLowerCase();
      const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.skills.some(s => s.toLowerCase().includes(q))
        || p.industry.toLowerCase().includes(q) || p.company.toLowerCase().includes(q) || p.jobTitle.toLowerCase().includes(q);
      const matchesIndustry = !industryFilter || p.industry === industryFilter;
      const matchesCompany = !companyFilter || p.company === companyFilter;
      return matchesQuery && matchesIndustry && matchesCompany;
    });
  }, [query, industryFilter, companyFilter]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground">Alumni Directory</h1>
          <p className="text-sm text-muted-foreground mt-1">Discover mentors by industry, company, or skills</p>
        </div>

        {/* Search & Filters */}
        <div className="space-y-3 mb-8">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search by name, skill, company, or industry..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-card shadow-card text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-3 py-2.5 rounded-lg shadow-card transition-colors ${
                showFilters ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:text-foreground'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>

          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap gap-3"
            >
              <select
                value={industryFilter}
                onChange={e => setIndustryFilter(e.target.value)}
                className="px-3 py-2 rounded-lg bg-card shadow-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">All Industries</option>
                {industries.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
              <select
                value={companyFilter}
                onChange={e => setCompanyFilter(e.target.value)}
                className="px-3 py-2 rounded-lg bg-card shadow-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">All Companies</option>
                {companies.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {(industryFilter || companyFilter) && (
                <button
                  onClick={() => { setIndustryFilter(''); setCompanyFilter(''); }}
                  className="text-sm text-primary hover:underline"
                >
                  Clear filters
                </button>
              )}
            </motion.div>
          )}
        </div>

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((profile, i) => (
              <AlumniCard key={profile.id} profile={profile} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground mb-2">No alumni found matching your search</p>
            <p className="text-sm text-muted-foreground">Try adjusting your filters or search for a different skill</p>
            {query && (
              <button onClick={() => { setQuery(''); setIndustryFilter(''); setCompanyFilter(''); }} className="mt-4 text-sm text-primary hover:underline">
                Clear all filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
