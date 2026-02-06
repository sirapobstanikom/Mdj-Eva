
import React from 'react';
import { DashboardStats } from '../types';
import { Users, BookOpen, UserCheck, Star, Zap } from 'lucide-react';

interface StatsCardsProps {
  stats: DashboardStats;
}

export const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  const items = [
    {
      label: 'ผู้เข้าร่วมทั้งหมด',
      value: `${stats.totalParticipants} คน`,
      icon: <Users className="w-5 h-5 text-blue-600" />,
      color: 'bg-blue-50 text-blue-700'
    },
    {
      label: 'พัฒนาการความรู้',
      value: `+${stats.knowledgeGain.toFixed(1)} pts`,
      icon: <Zap className="w-5 h-5 text-amber-600" />,
      color: 'bg-amber-50 text-amber-700'
    },
    {
      label: 'คะแนนวิทยากร',
      value: `${stats.avgTrainerScore.toFixed(2)} / 5`,
      icon: <UserCheck className="w-5 h-5 text-indigo-600" />,
      color: 'bg-indigo-50 text-indigo-700'
    },
    {
      label: 'ความพึงพอใจรวม',
      value: `${stats.overallSatisfaction.toFixed(1)}%`,
      icon: <Star className="w-5 h-5 text-emerald-600" />,
      color: 'bg-emerald-50 text-emerald-700'
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {items.map((item, idx) => (
        <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className={`p-3 rounded-xl ${item.color.split(' ')[0]}`}>
            {item.icon}
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{item.label}</p>
            <h3 className="text-xl font-bold text-gray-900">{item.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};
