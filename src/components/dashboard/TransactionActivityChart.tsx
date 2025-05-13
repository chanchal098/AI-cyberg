
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const data = [
  { time: '00:00', transactions: 23, fraudulent: 2 },
  { time: '01:00', transactions: 18, fraudulent: 1 },
  { time: '02:00', transactions: 15, fraudulent: 0 },
  { time: '03:00', transactions: 12, fraudulent: 0 },
  { time: '04:00', transactions: 10, fraudulent: 0 },
  { time: '05:00', transactions: 8, fraudulent: 1 },
  { time: '06:00', transactions: 14, fraudulent: 0 },
  { time: '07:00', transactions: 24, fraudulent: 1 },
  { time: '08:00', transactions: 35, fraudulent: 2 },
  { time: '09:00', transactions: 45, fraudulent: 3 },
  { time: '10:00', transactions: 61, fraudulent: 4 },
  { time: '11:00', transactions: 72, fraudulent: 3 },
  { time: '12:00', transactions: 78, fraudulent: 5 },
  { time: '13:00', transactions: 74, fraudulent: 4 },
  { time: '14:00', transactions: 69, fraudulent: 3 },
  { time: '15:00', transactions: 65, fraudulent: 2 },
  { time: '16:00', transactions: 61, fraudulent: 3 },
  { time: '17:00', transactions: 58, fraudulent: 2 },
  { time: '18:00', transactions: 54, fraudulent: 2 },
  { time: '19:00', transactions: 49, fraudulent: 1 },
  { time: '20:00', transactions: 45, fraudulent: 2 },
  { time: '21:00', transactions: 40, fraudulent: 1 },
  { time: '22:00', transactions: 35, fraudulent: 1 },
  { time: '23:00', transactions: 28, fraudulent: 1 },
];

const TransactionActivityChart = () => {
  return (
    <Card className="col-span-2">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Transaction Activity</CardTitle>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">24h</Button>
          <Button variant="ghost" size="sm">7d</Button>
          <Button variant="ghost" size="sm">30d</Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{
                top: 10,
                right: 30,
                left: 0,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient id="colorTransactions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9B87F5" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#9B87F5" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorFraudulent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F87171" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#F87171" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="time" 
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 10 }}
                tickFormatter={(value) => value}
              />
              <YAxis 
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 10 }}
              />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '0.5rem',
                  border: '1px solid #e2e8f0',
                  fontSize: '0.75rem'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="transactions" 
                stroke="#9B87F5" 
                fillOpacity={1} 
                fill="url(#colorTransactions)" 
                name="All Transactions"
              />
              <Area 
                type="monotone" 
                dataKey="fraudulent" 
                stroke="#F87171" 
                fillOpacity={1} 
                fill="url(#colorFraudulent)"
                name="Fraudulent" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default TransactionActivityChart;
