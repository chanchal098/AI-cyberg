import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import MobileNav from '@/components/layout/MobileNav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BarChart3, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts';

const Risk = () => {
  const riskTrends = [
    { date: '2024-01-10', score: 72 },
    { date: '2024-01-11', score: 68 },
    { date: '2024-01-12', score: 75 },
    { date: '2024-01-13', score: 71 },
    { date: '2024-01-14', score: 78 },
    { date: '2024-01-15', score: 82 },
  ];

  const riskCategories = [
    { name: 'Transaction Risk', value: 35, color: '#ef4444' },
    { name: 'Identity Risk', value: 25, color: '#f97316' },
    { name: 'Behavioral Risk', value: 20, color: '#eab308' },
    { name: 'Device Risk', value: 20, color: '#22c55e' },
  ];

  const riskFactors = [
    {
      category: 'Payment Fraud',
      score: 87,
      trend: 'up',
      change: '+12%',
      description: 'Credit card testing and stolen payment methods',
      factors: ['Unusual spending patterns', 'Multiple failed transactions', 'High-value purchases']
    },
    {
      category: 'Account Takeover',
      score: 73,
      trend: 'up',
      change: '+8%',
      description: 'Compromised user credentials and unauthorized access',
      factors: ['Login from new devices', 'Password reset attempts', 'Unusual login times']
    },
    {
      category: 'Identity Theft',
      score: 65,
      trend: 'down',
      change: '-5%',
      description: 'Synthetic identities and stolen personal information',
      factors: ['Mismatched identity data', 'Recent identity changes', 'SSN discrepancies']
    },
    {
      category: 'Bot Activity',
      score: 58,
      trend: 'up',
      change: '+15%',
      description: 'Automated attacks and non-human behavior patterns',
      factors: ['Rapid transaction sequences', 'Script-like behavior', 'API abuse patterns']
    }
  ];

  const getRiskColor = (score: number) => {
    if (score >= 80) return 'text-red-600';
    if (score >= 60) return 'text-orange-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getRiskBg = (score: number) => {
    if (score >= 80) return 'bg-red-100';
    if (score >= 60) return 'bg-orange-100';
    if (score >= 40) return 'bg-yellow-100';
    return 'bg-green-100';
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex">
        <Sidebar />
        <main className="flex-1 lg:pl-64 pb-16 lg:pb-0">
          <div className="container mx-auto p-4 md:p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <BarChart3 className="h-6 w-6 text-primary" />
                  Risk Analysis
                </h1>
                <p className="text-muted-foreground">
                  Comprehensive risk assessment and threat analysis
                </p>
              </div>
              <Button>Download Report</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-orange-600">78</div>
                  <div className="text-sm text-muted-foreground">Overall Risk Score</div>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-red-500" />
                    <span className="text-xs text-red-500">+6% from yesterday</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-red-600">156</div>
                  <div className="text-sm text-muted-foreground">High Risk Events</div>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-red-500" />
                    <span className="text-xs text-red-500">+23% this week</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-yellow-600">89%</div>
                  <div className="text-sm text-muted-foreground">Detection Accuracy</div>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-green-500" />
                    <span className="text-xs text-green-500">+2% this month</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-green-600">$2.8M</div>
                  <div className="text-sm text-muted-foreground">Fraud Prevented</div>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-green-500" />
                    <span className="text-xs text-green-500">+18% this month</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Risk Score Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={riskTrends}>
                        <defs>
                          <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString()} />
                        <YAxis />
                        <CartesianGrid strokeDasharray="3 3" />
                        <Tooltip />
                        <Area 
                          type="monotone" 
                          dataKey="score" 
                          stroke="#f97316" 
                          fillOpacity={1} 
                          fill="url(#riskGradient)" 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Risk Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={riskCategories}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {riskCategories.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Risk Factor Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {riskFactors.map((factor, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{factor.category}</h3>
                          <p className="text-sm text-muted-foreground">{factor.description}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className={`text-lg font-bold ${getRiskColor(factor.score)}`}>
                              {factor.score}/100
                            </div>
                            <div className="flex items-center gap-1">
                              {factor.trend === 'up' ? (
                                <TrendingUp className="h-3 w-3 text-red-500" />
                              ) : (
                                <TrendingDown className="h-3 w-3 text-green-500" />
                              )}
                              <span className={`text-xs ${factor.trend === 'up' ? 'text-red-500' : 'text-green-500'}`}>
                                {factor.change}
                              </span>
                            </div>
                          </div>
                          <Badge className={getRiskBg(factor.score)}>
                            {factor.score >= 80 ? 'Critical' : factor.score >= 60 ? 'High' : factor.score >= 40 ? 'Medium' : 'Low'}
                          </Badge>
                        </div>
                      </div>
                      
                      <Progress value={factor.score} className="h-2" />
                      
                      <div className="flex flex-wrap gap-2">
                        {factor.factors.map((f, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {f}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
      <MobileNav />
    </div>
  );
};

export default Risk;