import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import MobileNav from '@/components/layout/MobileNav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ListChecks, Search, Filter, Download } from 'lucide-react';

const Transactions = () => {
  const transactions = [
    {
      id: 'TXN-8294',
      user: 'john.doe@example.com',
      amount: '$2,450.00',
      type: 'Purchase',
      status: 'flagged',
      riskScore: 87,
      timestamp: '2024-01-15 14:32:15',
      location: 'New York, NY',
      merchant: 'Electronics Store Inc.',
      method: 'Credit Card ****1234'
    },
    {
      id: 'TXN-8295',
      user: 'sarah.wilson@company.com',
      amount: '$89.99',
      type: 'Transfer',
      status: 'approved',
      riskScore: 12,
      timestamp: '2024-01-15 14:28:42',
      location: 'San Francisco, CA',
      merchant: 'Internal Transfer',
      method: 'Bank Account ****5678'
    },
    {
      id: 'TXN-8296',
      user: 'mike.johnson@business.co',
      amount: '$1,200.00',
      type: 'Withdrawal',
      status: 'blocked',
      riskScore: 94,
      timestamp: '2024-01-15 14:25:18',
      location: 'Unknown Location',
      merchant: 'ATM Withdrawal',
      method: 'Debit Card ****9012'
    },
    {
      id: 'TXN-8297',
      user: 'emma.davis@email.com',
      amount: '$45.67',
      type: 'Purchase',
      status: 'approved',
      riskScore: 8,
      timestamp: '2024-01-15 14:22:33',
      location: 'Los Angeles, CA',
      merchant: 'Coffee Shop Chain',
      method: 'Mobile Payment'
    },
    {
      id: 'TXN-8298',
      user: 'alex.brown@domain.com',
      amount: '$3,500.00',
      type: 'Transfer',
      status: 'reviewing',
      riskScore: 72,
      timestamp: '2024-01-15 14:20:05',
      location: 'Miami, FL',
      merchant: 'Wire Transfer',
      method: 'Bank Account ****3456'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'flagged': return 'bg-red-100 text-red-800';
      case 'blocked': return 'bg-red-100 text-red-800';
      case 'reviewing': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return 'text-red-600 font-semibold';
    if (score >= 50) return 'text-orange-600 font-semibold';
    if (score >= 25) return 'text-yellow-600 font-semibold';
    return 'text-green-600 font-semibold';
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
                  <ListChecks className="h-6 w-6 text-primary" />
                  Transaction Log
                </h1>
                <p className="text-muted-foreground">
                  Monitor and analyze all transaction activity in real-time
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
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
                  <div className="text-2xl font-bold">1,247</div>
                  <div className="text-sm text-muted-foreground">Total Transactions</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-red-600">23</div>
                  <div className="text-sm text-muted-foreground">Flagged/Blocked</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-yellow-600">45</div>
                  <div className="text-sm text-muted-foreground">Under Review</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold">$2.8M</div>
                  <div className="text-sm text-muted-foreground">Total Volume</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Transactions</CardTitle>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Search transactions..." className="pl-8 w-64" />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((transaction) => (
                    <div key={transaction.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{transaction.id}</h3>
                          <p className="text-sm text-muted-foreground">{transaction.user}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="text-lg font-semibold">{transaction.amount}</div>
                            <div className="text-sm text-muted-foreground">{transaction.type}</div>
                          </div>
                          <Badge className={getStatusColor(transaction.status)}>
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Risk Score:</span>
                          <span className={`ml-2 ${getRiskColor(transaction.riskScore)}`}>
                            {transaction.riskScore}/100
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Location:</span>
                          <span className="ml-2">{transaction.location}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Time:</span>
                          <span className="ml-2">{transaction.timestamp}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Merchant:</span>
                          <span className="ml-2">{transaction.merchant}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Payment Method:</span>
                          <span className="ml-2">{transaction.method}</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">View Details</Button>
                        {transaction.status === 'reviewing' && (
                          <>
                            <Button variant="outline" size="sm">Approve</Button>
                            <Button variant="outline" size="sm">Block</Button>
                          </>
                        )}
                        {transaction.status === 'flagged' && (
                          <Button variant="outline" size="sm">Investigate</Button>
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

export default Transactions;