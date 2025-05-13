
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import MobileNav from '@/components/layout/MobileNav';
import StatCard from '@/components/dashboard/StatCard';
import ThreatMap from '@/components/dashboard/ThreatMap';
import RiskScoreChart from '@/components/dashboard/RiskScoreChart';
import TransactionActivityChart from '@/components/dashboard/TransactionActivityChart';
import RecentActivityList from '@/components/dashboard/RecentActivityList';
import FraudSignatures from '@/components/dashboard/FraudSignatures';

import { 
  ShieldAlert, 
  AlertCircle, 
  UserCheck, 
  DollarSign 
} from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex">
        <Sidebar />
        <main className="flex-1 lg:pl-64 pb-16 lg:pb-0">
          <div className="container mx-auto p-4 md:p-6 space-y-6">
            <div>
              <h1 className="text-2xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome back. Here's what's happening with your fraud detection system today.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Active Threats"
                value={14}
                icon={<ShieldAlert className="h-4 w-4 text-brand-purple-300" />}
                trend={{ value: "12%", positive: false }}
              />
              <StatCard
                title="Risk Alerts"
                value={28}
                icon={<AlertCircle className="h-4 w-4 text-amber-500" />}
                trend={{ value: "8%", positive: false }}
              />
              <StatCard
                title="User Verifications"
                value={542}
                icon={<UserCheck className="h-4 w-4 text-green-500" />}
                trend={{ value: "9%", positive: true }}
              />
              <StatCard
                title="Protected Value"
                value="$189,432"
                icon={<DollarSign className="h-4 w-4 text-blue-500" />}
                trend={{ value: "13%", positive: true }}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <ThreatMap />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <RiskScoreChart />
              <TransactionActivityChart />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <RecentActivityList />
              <FraudSignatures />
            </div>
          </div>
        </main>
      </div>
      <MobileNav />
    </div>
  );
};

export default Index;
