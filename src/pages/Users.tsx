import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import MobileNav from '@/components/layout/MobileNav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Users as UsersIcon, Search, Filter, UserPlus, Shield } from 'lucide-react';

const Users = () => {
  const users = [
    {
      id: 'U001',
      name: 'John Doe',
      email: 'john.doe@example.com',
      status: 'active',
      riskLevel: 'high',
      lastLogin: '2 hours ago',
      loginAttempts: 12,
      location: 'New York, NY',
      accountAge: '2 years',
      transactions: 847,
      flaggedTransactions: 12
    },
    {
      id: 'U002',
      name: 'Sarah Wilson',
      email: 'sarah.wilson@company.com',
      status: 'active',
      riskLevel: 'low',
      lastLogin: '1 hour ago',
      loginAttempts: 1,
      location: 'San Francisco, CA',
      accountAge: '3 years',
      transactions: 1203,
      flaggedTransactions: 2
    },
    {
      id: 'U003',
      name: 'Mike Johnson',
      email: 'mike.johnson@business.co',
      status: 'suspended',
      riskLevel: 'critical',
      lastLogin: '6 hours ago',
      loginAttempts: 25,
      location: 'Unknown',
      accountAge: '6 months',
      transactions: 156,
      flaggedTransactions: 45
    },
    {
      id: 'U004',
      name: 'Emma Davis',
      email: 'emma.davis@email.com',
      status: 'active',
      riskLevel: 'medium',
      lastLogin: '30 minutes ago',
      loginAttempts: 3,
      location: 'Los Angeles, CA',
      accountAge: '1 year',
      transactions: 523,
      flaggedTransactions: 8
    },
    {
      id: 'U005',
      name: 'Alex Brown',
      email: 'alex.brown@domain.com',
      status: 'pending',
      riskLevel: 'medium',
      lastLogin: 'Never',
      loginAttempts: 0,
      location: 'Miami, FL',
      accountAge: '1 week',
      transactions: 0,
      flaggedTransactions: 0
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'suspended': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'blocked': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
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
                  <UsersIcon className="h-6 w-6 text-primary" />
                  User Monitoring
                </h1>
                <p className="text-muted-foreground">
                  Monitor user behavior and identify potential security risks
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add User
                </Button>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold">2,547</div>
                  <div className="text-sm text-muted-foreground">Total Users</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-red-600">23</div>
                  <div className="text-sm text-muted-foreground">High Risk Users</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-orange-600">12</div>
                  <div className="text-sm text-muted-foreground">Suspended</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-green-600">2,512</div>
                  <div className="text-sm text-muted-foreground">Active Users</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>User Directory</CardTitle>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Search users..." className="pl-8 w-64" />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((user) => (
                    <div key={user.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-primary font-semibold">
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-semibold">{user.name}</h3>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                            <p className="text-xs text-muted-foreground">ID: {user.id}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getRiskColor(user.riskLevel)}>
                            {user.riskLevel} risk
                          </Badge>
                          <Badge className={getStatusColor(user.status)}>
                            {user.status}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Last Login:</span>
                          <div className="font-medium">{user.lastLogin}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Login Attempts:</span>
                          <div className="font-medium">{user.loginAttempts}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Location:</span>
                          <div className="font-medium">{user.location}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Account Age:</span>
                          <div className="font-medium">{user.accountAge}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Transactions:</span>
                          <div className="font-medium">{user.transactions}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Flagged:</span>
                          <div className={`font-medium ${user.flaggedTransactions > 10 ? 'text-red-600' : user.flaggedTransactions > 5 ? 'text-orange-600' : 'text-green-600'}`}>
                            {user.flaggedTransactions}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">View Profile</Button>
                        <Button variant="outline" size="sm">View Activity</Button>
                        {user.status === 'active' && user.riskLevel === 'high' && (
                          <Button variant="outline" size="sm">
                            <Shield className="h-4 w-4 mr-1" />
                            Suspend
                          </Button>
                        )}
                        {user.status === 'suspended' && (
                          <Button variant="outline" size="sm">Reactivate</Button>
                        )}
                        {user.status === 'pending' && (
                          <Button variant="outline" size="sm">Approve</Button>
                        )}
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

export default Users;