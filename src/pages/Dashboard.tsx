import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Layers,
  Rocket,
  Globe,
  Wallet,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { MetricCard } from '@/components/ui/metric-card';
import { CompanySearch } from '@/components/search/CompanySearch';
import { supabase } from '@/integrations/supabase/client';
import type { CompanyShort } from '@/types/company';

type Counts = {
  total: number;
  enterprise: number;
  startup: number;
  public: number;
  fintech: number;
};

const Dashboard = () => {
  const navigate = useNavigate();

  const [counts, setCounts] = useState<Counts>({
    total: 0,
    enterprise: 0,
    startup: 0,
    public: 0,
    fintech: 0,
  });

  const [companies, setCompanies] = useState<CompanyShort[]>([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      const { data, error } = await supabase
        .from('companies')
        .select('company_id, name, short_name, category');

      console.log('companies query result:', { data, error });

      if (error) {
        console.error('Error fetching companies:', error);
        return;
      }

      const companyData = (data || []) as CompanyShort[];
      setCompanies(companyData);

      setCounts({
        total: companyData.length,
        enterprise: companyData.filter(c => (c.category || '').toLowerCase().includes('enterprise')).length,
        startup: companyData.filter(c => (c.category || '').toLowerCase().includes('startup')).length,
        public: companyData.filter(c => (c.category || '').toLowerCase().includes('public')).length,
        fintech: companyData.filter(c => {
          const cat = (c.category || '').toLowerCase();
          return cat.includes('fintech') || cat.includes('fin');
        }).length,
      });
    };

    fetchDashboardData();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-8"
    >
      <motion.div variants={itemVariants}>
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Real-time snapshot of your placement ecosystem
        </p>
      </motion.div>

      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          <MetricCard
            title="Total Companies"
            value={counts.total}
            description="All recruiting partners"
            icon={Building2}
            onClick={() => navigate('/companies')}
          />
          <MetricCard
            title="Enterprise"
            value={counts.enterprise}
            description="Large-scale corporations"
            icon={Layers}
            variant="marquee"
            onClick={() => navigate('/companies?category=enterprise')}
          />
          <MetricCard
            title="Startup"
            value={counts.startup}
            description="Early-stage companies"
            icon={Rocket}
            variant="super-dream"
            onClick={() => navigate('/companies?category=startup')}
          />
          <MetricCard
            title="Public"
            value={counts.public}
            description="Publicly listed companies"
            icon={Globe}
            variant="dream"
            onClick={() => navigate('/companies?category=public')}
          />
          <MetricCard
            title="FinTech"
            value={counts.fintech}
            description="Financial technology firms"
            icon={Wallet}
            variant="regular"
            onClick={() => navigate('/companies?category=fintech')}
          />
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="pt-4">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-card">
          <div className="max-w-2xl mx-auto text-center mb-6">
            <h2 className="font-display text-xl font-semibold text-foreground mb-2">
              Quick Company Access
            </h2>
            <p className="text-muted-foreground text-sm">
              Search and navigate directly to any company's detailed profile
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <CompanySearch companies={companies} />
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary-foreground/20 rounded-lg">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span className="font-medium">Hiring Velocity</span>
            </div>
            <p className="text-3xl font-display font-bold">31,000+</p>
            <p className="text-sm text-primary-foreground/70 mt-1">Open positions across partners</p>
          </div>

          <div className="bg-gradient-to-br from-accent to-accent/80 rounded-2xl p-6 text-accent-foreground">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-accent-foreground/20 rounded-lg">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-medium">Average Package</span>
            </div>
            <p className="text-3xl font-display font-bold">₹18.5 LPA</p>
            <p className="text-sm text-accent-foreground/70 mt-1">Across all categories</p>
          </div>

          <div className="bg-gradient-to-br from-dream to-dream/80 rounded-2xl p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-white/20 rounded-lg">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-medium">New Partners</span>
            </div>
            <p className="text-3xl font-display font-bold">12</p>
            <p className="text-sm text-white/70 mt-1">Added this quarter</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;