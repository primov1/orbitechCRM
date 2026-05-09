'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LogOut, Users, GraduationCap, DollarSign, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    if (!user) {
      router.push('/login');
      return;
    }

    const fetchStats = async () => {
      try {
        const [studentStats, financeStats, crmStats] = await Promise.all([
          api.get('/students/stats'),
          api.get('/finance/summary'),
          api.get('/crm/stats'),
        ]);

        setStats({
          students: studentStats.data,
          finance: financeStats.data,
          crm: crmStats.data,
        });
      } catch (err) {
        console.error('Failed to fetch stats', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user, router]);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (!mounted) return null;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-[#2563EB] text-white p-2 rounded-lg">
            <TrendingUp size={24} />
          </div>
          <h1 className="text-xl font-bold text-[#111827]">ORBITECH CRM</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-[#111827]">{user.fullName}</p>
            <p className="text-xs text-gray-500 capitalize">{user.role}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={handleLogout} className="text-gray-500 hover:text-red-600">
            <LogOut size={20} />
          </Button>
        </div>
      </nav>

      <main className="p-8 max-w-7xl mx-auto space-y-8">
        <header>
          <h2 className="text-3xl font-bold text-[#111827]">Welcome back, {user.fullName.split(' ')[0]} 👋</h2>
          <p className="text-gray-500 mt-1">Here is what is happening in your educational center today.</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Students"
            value={stats?.students?.total || 0}
            description="Active enrollment"
            icon={<Users className="text-[#2563EB]" />}
            color="bg-blue-50"
          />
          <StatCard
            title="Monthly Revenue"
            value={`${stats?.finance?.monthlyRevenue?.toLocaleString() || 0} UZS`}
            description="Payments this month"
            icon={<DollarSign className="text-green-600" />}
            color="bg-green-50"
          />
          <StatCard
            title="New Leads"
            value={stats?.crm?.newLeads || 0}
            description="+12% from last week"
            icon={<TrendingUp className="text-purple-600" />}
            color="bg-purple-50"
          />
          <StatCard
            title="Active Groups"
            value="24"
            description="12 ongoing now"
            icon={<GraduationCap className="text-orange-600" />}
            color="bg-orange-50"
          />
        </div>

        {/* Placeholder for more dashboard content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-100 rounded-xl">
                Activity chart will be here
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Top Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100" />
                    <div className="flex-1">
                      <div className="h-4 bg-gray-100 rounded w-24 mb-1" />
                      <div className="h-3 bg-gray-50 rounded w-16" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, description, icon, color }: any) {
  return (
    <Card className="border-none shadow-sm hover:shadow-md transition-shadow duration-200">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
            <h3 className="text-2xl font-bold text-[#111827]">{value}</h3>
            <p className="text-xs text-gray-400 mt-1">{description}</p>
          </div>
          <div className={`${color} p-3 rounded-xl`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
