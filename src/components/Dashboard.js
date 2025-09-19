import { AlertCircle, CheckCircle, Clock } from 'lucide-react';
import React from 'react';
import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  Cell,
  BarChart,
  XAxis,
  YAxis,
  Bar,
} from 'recharts';

const Dashboard = () => {
  const taskSummary = {
    completed: 45,
    pending: 28,
    overdue: 12,
  };

  const pieData = [
    { name: 'Completed', value: taskSummary.completed, color: '#4ade80' },
    { name: 'Pending', value: taskSummary.pending, color: '#fbbf24' },
    { name: 'Overdue', value: taskSummary.overdue, color: '#f87171' },
  ];

  const weeklyData = [
    { name: 'Mon', completed: 8, pending: 5, overdue: 2 },
    { name: 'Tue', completed: 10, pending: 4, overdue: 1 },
    { name: 'Wed', completed: 7, pending: 6, overdue: 3 },
    { name: 'Thu', completed: 12, pending: 4, overdue: 2 },
    { name: 'Fri', completed: 8, pending: 9, overdue: 4 },
  ];

  return (
    <div className='p-6 space-y-6 bg-gray-50 min-h-screen mt-[30px]'>
      <h1 className='text-3xl font-bold text-gray-900'>Task Management</h1>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        <div className='card border-[1px] border-gray-300 shadow-md rounded-xl p-4'>
          <div className='pb-2'>
            <h1 className='text-sm font-medium text-center'>Completed Tasks</h1>
            <CheckCircle className='h-4 w-4 text-green-500 mx-auto mt-2' />
          </div>
          <div>
            <div className='text-2xl font-bold'>{taskSummary.completed}</div>
          </div>
        </div>
        <div className='card border-[1px] border-gray-300 shadow-md rounded-xl p-4'>
          <div className='pb-2'>
            <h1 className='text-sm font-medium text-center'>Pending Tasks</h1>
            <Clock className='h-4 w-4 text-yellow-500 mx-auto mt-2' />
          </div>
          <div>
            <div className='text-2xl font-bold'>{taskSummary.pending}</div>
          </div>
        </div>
        <div className='card border-[1px] border-gray-300 shadow-md rounded-xl p-4'>
          <div className='pb-2'>
            <h1 className='text-sm font-medium text-center'>Overdue Tasks</h1>
            <AlertCircle className='h-4 w-4 text-red-500 mx-auto mt-2' />
          </div>
          <div>
            <div className='text-2xl font-bold'>{taskSummary.overdue}</div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        <div className='card border-[1px] border-gray-300 shadow-md rounded-xl p-4'>
          <div className='card-header'>
            <h1 className='text-3xl font-bold text-gray-900'>
              Task Distribution
            </h1>
          </div>
          <div className='card-content'>
            <PieChart width={250} height={250}>
              <Pie
                data={pieData}
                cx='50%'
                cy='50%'
                innerRadius={60}
                outerRadius={80}
                dataKey='value'
                paddingAngle={5}
                fill='#8884d8'
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </div>
        </div>

        <div className='card border-[1px] border-gray-300 shadow-md rounded-xl p-4'>
          <div className='card-header'>
            <h1 className='text-3xl font-bold text-gray-900'>
              Weekly Task Overview
            </h1>
          </div>
          <div className='card-content mt-3'>
            <div className='h-64'>
              <BarChart width={300} height={250} data={weeklyData}>
                <XAxis dataKey='name' />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey='completed' fill='#4ade80' stackId='a' />
                <Bar dataKey='pending' fill='#fbbf24' stackId='a' />
                <Bar dataKey='overdue' fill='#f87171' stackId='a' />
              </BarChart>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
