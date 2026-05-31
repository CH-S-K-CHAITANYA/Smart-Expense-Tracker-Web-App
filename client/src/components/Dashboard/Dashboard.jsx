import React, { useState, useEffect } from 'react';
import { FiAlertTriangle } from 'react-icons/fi';
import api from '../../services/api';
import SummaryCards from './SummaryCards';
import RecentTransactions from './RecentTransactions';
import CategoryChart from '../Charts/CategoryChart';
import MonthlyChart from '../Charts/MonthlyChart';

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const { data } = await api.get('/dashboard/summary');
      setSummary(data);
    } catch (error) {
      console.error('Error fetching summary:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Your financial overview at a glance</p>
      </div>

      {summary?.budgetAlerts?.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-3">
            <FiAlertTriangle className="text-yellow-600 w-5 h-5" />
            <h3 className="font-semibold text-yellow-800">Budget Alerts</h3>
          </div>
          <div className="space-y-2">
            {summary.budgetAlerts.map((alert, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  alert.isOverBudget ? 'bg-red-100' : 'bg-yellow-100'
                }`}
              >
                <span className="font-medium">{alert.category}</span>
                <span className={alert.isOverBudget ? 'text-red-600' : 'text-yellow-700'}>
                  ₹{alert.spent.toFixed(2)} / ₹{alert.limit.toFixed(2)} ({alert.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <SummaryCards summary={summary} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CategoryChart />
        <MonthlyChart />
      </div>

      <RecentTransactions transactions={summary?.recentTransactions || []} />
    </div>
  );
};

export default Dashboard;