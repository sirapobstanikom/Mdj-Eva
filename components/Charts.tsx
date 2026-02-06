
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Legend, ComposedChart, Line, Area
} from 'recharts';
import { ParticipantScore } from '../types';

interface ChartsProps {
  data: ParticipantScore[];
}

export const Charts: React.FC<ChartsProps> = ({ data }) => {
  const chartData = data.slice(0, 15).map((p, idx) => ({
    name: `P${idx + 1}`,
    'ก่อนอบรม': p.preKnowledge,
    'หลังอบรม': p.postKnowledge,
  }));

  const categoryAverages = [
    { name: 'วิทยากร', score: data.reduce((a, b) => a + b.trainerRating, 0) / data.length },
    { name: 'เนื้อหา', score: data.reduce((a, b) => a + b.contentRating, 0) / data.length },
    { name: 'สถานที่', score: data.reduce((a, b) => a + b.facilityRating, 0) / data.length },
    { name: 'ประโยชน์', score: data.reduce((a, b) => a + b.utilityRating, 0) / data.length },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-sm font-bold text-gray-800 mb-6 uppercase tracking-wider">เปรียบเทียบความรู้ (Pre vs Post)</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
              <YAxis domain={[0, 5]} axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill: '#f8fafc'}} />
              <Legend verticalAlign="top" align="right" />
              <Bar dataKey="ก่อนอบรม" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={20} />
              <Bar dataKey="หลังอบรม" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-sm font-bold text-gray-800 mb-6 uppercase tracking-wider">คะแนนความพึงพอใจรายด้าน</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={categoryAverages} layout="vertical">
              <CartesianGrid stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" domain={[0, 5]} hide />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 600}} />
              <Tooltip />
              <Bar dataKey="score" fill="#10b981" radius={[0, 4, 4, 0]} barSize={30} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
