import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';
import { CompanySearch } from '@/components/search/CompanySearch';
import { CompanyCard } from '@/components/companies/CompanyCard';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import type { CompanyShort } from '@/types/company';

const categoryFilters = [
  { key: null, label: 'All' },
  { key: 'enterprise', label: 'Enterprise' },
  { key: 'startup', label: 'Startup' },
  { key: 'public', label: 'Public' },
  { key: 'fintech', label: 'FinTech' },
  { key: 'smb', label: 'SMB' },
];

const Companies = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [searchQuery, setSearchQuery] = useState('');
  const [companies, setCompanies] = useState<CompanyShort[]>([]);

  useEffect(() => {
    const fetchCompanies = async () => {
      const { data, error } = await supabase
        .from('companies')
        .select('company_id, name, short_name, category, employee_size, nature_of_company');

      console.log('companies page result:', { data, error });

      if (error) {
        console.error('Error fetching companies page:', error);
        return;
      }

      setCompanies((data as CompanyShort[]) || []);
    };

    fetchCompanies();
  }, []);

  const countsMap = useMemo(() => {
    const counts: Record<string, number> = { all: companies.length };

    companies.forEach((company) => {
      const cat = (company.category || '').toLowerCase().trim();
      // Map similar categories to filter keys
      if (cat.includes('enterprise')) counts['enterprise'] = (counts['enterprise'] || 0) + 1;
      else if (cat.includes('startup')) counts['startup'] = (counts['startup'] || 0) + 1;
      else if (cat.includes('public')) counts['public'] = (counts['public'] || 0) + 1;
      else if (cat.includes('fintech') || cat.includes('fin')) counts['fintech'] = (counts['fintech'] || 0) + 1;
      else if (cat.includes('smb')) counts['smb'] = (counts['smb'] || 0) + 1;
      else counts[cat] = (counts[cat] || 0) + 1;
    });

    return counts;
  }, [companies]);

  const filteredCompanies = useMemo(() => {
    let filtered = [...companies];

    if (categoryParam) {
      filtered = filtered.filter((company) => {
        const cat = (company.category || '').toLowerCase().trim();
        return cat.includes(categoryParam.toLowerCase());
      });
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (company) =>
          company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          company.short_name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [companies, categoryParam, searchQuery]);

  const handleFilterChange = (category: string | null) => {
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  const getCategoryBadgeClass = (key: string | null) => {
    if (!key) return 'bg-primary text-primary-foreground';
    switch (key) {
      case 'marquee':
        return 'badge-marquee';
      case 'superdream':
        return 'badge-super-dream';
      case 'dream':
        return 'badge-dream';
      case 'regular':
        return 'badge-regular';
      case 'enterprise':
        return 'badge-enterprise';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-6"
    >
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Companies
        </h1>
        <p className="text-muted-foreground">
          Explore and discover our recruiting partners
        </p>
      </div>

      <div className="space-y-4">
        <CompanySearch
          companies={companies}
          placeholder="Search companies..."
        />

        <div className="flex flex-wrap gap-2">
          {categoryFilters.map((filter) => {
            const count =
              filter.key === null ? countsMap.all : countsMap[filter.key] || 0;

            const isActive =
              categoryParam === filter.key || (!categoryParam && !filter.key);

            return (
              <button
                key={filter.key || 'all'}
                onClick={() => handleFilterChange(filter.key)}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-2',
                  isActive
                    ? getCategoryBadgeClass(filter.key)
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                )}
              >
                {filter.label}
                <span
                  className={cn(
                    'px-1.5 py-0.5 rounded-md text-xs',
                    isActive ? 'bg-white/20' : 'bg-muted'
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{filteredCompanies.length}</span> companies
        </p>
      </div>

      {filteredCompanies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCompanies.map((company, index) => (
            <CompanyCard key={company.company_id} company={company} index={index} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">
            No companies found
          </h3>
          <p className="text-muted-foreground">
            Try adjusting your search or filters
          </p>
        </div>
      )}
    </motion.div>
  );
};

export default Companies;