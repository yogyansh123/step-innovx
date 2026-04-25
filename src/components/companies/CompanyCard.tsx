import { motion } from 'framer-motion';
import { Building2, Users, Briefcase } from 'lucide-react';
import { CompanyShort } from '@/types/company';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

interface CompanyCardProps {
  company: CompanyShort;
  index?: number;
}

export function CompanyCard({ company, index = 0 }: CompanyCardProps) {
  const navigate = useNavigate();

  const getCategoryBadgeClass = (category: string) => {
    const cat = (category || '').toLowerCase().trim();
    if (cat.includes('enterprise')) return 'badge-enterprise';
    if (cat.includes('startup')) return 'badge-regular';
    if (cat.includes('fintech')) return 'badge-dream';
    if (cat.includes('public')) return 'badge-super-dream';
    return 'bg-muted text-muted-foreground';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      onClick={() => navigate(`/companies/${company.company_id}`)}
      className="bg-card border border-border rounded-2xl p-6 cursor-pointer shadow-card hover:shadow-card-hover transition-all duration-200 group"
    >
      {/* Header with Logo and Category */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center overflow-hidden">
          <Building2 className="w-7 h-7 text-muted-foreground" />
        </div>
        <span className={cn(
          'px-3 py-1 text-xs font-semibold rounded-full',
          getCategoryBadgeClass(company.category)
        )}>
          {(company.category || 'N/A').trim()}
        </span>
      </div>

      {/* Company Name */}
      <h3 className="font-display font-bold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
        {company.short_name}
      </h3>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-1">
        {company.name}
      </p>

      {/* Info Grid */}
      <div className="space-y-3">
        {company.nature_of_company && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Briefcase className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{company.nature_of_company}</span>
          </div>
        )}
        
        {company.employee_size && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="w-4 h-4 flex-shrink-0" />
            <span>{company.employee_size}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
