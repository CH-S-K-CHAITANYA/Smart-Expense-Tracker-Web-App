import React from 'react';
import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiBriefcase } from 'react-icons/fi';

const SummaryCards = ({ summary }) => {
  const cards = [
    {
      title: 'Total Balance',
      value: summary?.balance || 0,
      icon: FiBriefcase,
      color: 'bg-primary-500',
      textColor: 'text-primary-600'
    },
    {
      title: 'Total Income',
      value: summary?.totalIncome || 0,
      icon: FiTrendingUp,
      color: 'bg-green-500',
      textColor: 'text-green-600'
    },
    {
      title: 'Total Expenses',
      value: summary?.totalExpenses || 0,
      icon: FiTrendingDown,
      color: 'bg-red-500',
      textColor: 'text-red-600'
    },
    {
      title: 'This Month',
      value: summary?.monthlyBalance || 0,
      icon: FiDollarSign,
      color: 'bg-purple-500',
      textColor: 'text-purple-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">{card.title}</p>
                <p className={`text-2xl font-bold mt-1 ${card.textColor}`}>
                  ₹{card.value.toFixed(2)}
                </p>
              </div>
              <div className={`${card.color} p-3 rounded-full`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SummaryCards;