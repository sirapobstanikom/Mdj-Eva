
import React, { useState, useMemo } from 'react';
import * as XLSX from 'xlsx';
import { Upload, FileSpreadsheet, RefreshCcw, LayoutDashboard, Search } from 'lucide-react';
import { ParticipantScore, DashboardStats, AIAnalysis } from './types';
import { analyzeTrainingScores } from './services/openaiService';
import { StatsCards } from './components/StatsCards';
import { Charts } from './components/Charts';
import { Insights } from './components/Insights';

export async function askOpenAI(message: string) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  if (!res.ok) {
    throw new Error("เรียก OpenAI ไม่สำเร็จ");
  }

  const data = await res.json();
  return data.text;
}

const App: React.FC = () => {
  const [data, setData] = useState<ParticipantScore[]>([]);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const stats = useMemo<DashboardStats>(() => {
    if (data.length === 0) return { 
      totalParticipants: 0, avgPreScore: 0, avgPostScore: 0, 
      knowledgeGain: 0, avgTrainerScore: 0, avgContentScore: 0, 
      avgFacilityScore: 0, overallSatisfaction: 0 
    };
    
    const count = data.length;
    const avgPre = data.reduce((s, p) => s + p.preKnowledge, 0) / count;
    const avgPost = data.reduce((s, p) => s + p.postKnowledge, 0) / count;
    const avgTrainer = data.reduce((s, p) => s + p.trainerRating, 0) / count;
    const avgContent = data.reduce((s, p) => s + p.contentRating, 0) / count;
    const avgFacility = data.reduce((s, p) => s + p.facilityRating, 0) / count;
    const avgUtility = data.reduce((s, p) => s + p.utilityRating, 0) / count;

    return {
      totalParticipants: count,
      avgPreScore: avgPre,
      avgPostScore: avgPost,
      knowledgeGain: avgPost - avgPre,
      avgTrainerScore: avgTrainer,
      avgContentScore: avgContent,
      avgFacilityScore: avgFacility,
      overallSatisfaction: (avgPost / 5) * 100
    };
  }, [data]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();
    reader.onload = async (event) => {
      const bstr = event.target?.result;
      const workbook = XLSX.read(bstr, { type: 'binary' });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      const rawData = XLSX.utils.sheet_to_json<any>(worksheet);

      const mappedData: ParticipantScore[] = rawData.map((row, index) => {
        // Helper to find column containing partial text
        const getVal = (search: string) => {
          const key = Object.keys(row).find(k => k.includes(search));
          return key ? parseFloat(row[key]) || 0 : 0;
        };
        const getStr = (search: string) => {
          const key = Object.keys(row).find(k => k.includes(search));
          return key ? String(row[key] || '') : '';
        };

        return {
          id: index,
          name: `Participant ${index + 1}`,
          organization: getStr('ชื่อองค์กร'),
          preKnowledge: getVal('ก่อนเข้าอบรม'),
          postKnowledge: getVal('หลังเข้าอบรม'),
          trainerRating: (getVal('ความรู้ของวิทยากร') + getVal('การอธิบายที่เข้าใจง่าย') + getVal('การสร้างบรรยายกาศ') + getVal('การช่วยเหลือในการไขข้อข้องใจ')) / 4,
          contentRating: (getVal('เนื้อหาตรงต่อวัตถุประสงค์') + getVal('ความชัดเจนและลำดับของเนื้อหา') + getVal('กิจกรรมเสริมสร้างการเรียนรู้') + getVal('ความเหมาะสมของระยะเวลา')) / 4,
          facilityRating: (getVal('การเดินทางและสถานที่') + getVal('โสตทัศนูปกรณ์') + getVal('อาหาร')) / 3,
          utilityRating: (getVal('มีประโยชน์ต่อคุณ') + getVal('นำสิ่งที่เรียนรู้ไปใช้ได้')) / 2,
          recommendationRating: getVal('แนะนำหลักสูตรนี้ให้ผู้อื่น'),
          comments: {
            topics: getStr('หัวข้อในหลักสูตรที่ท่านอยากให้เพิ่มเติม'),
            feelings: getStr('รู้สึกอย่างไรกับการเรียนครั้งนี้'),
            future: getStr('อยากเรียนหลักสูตรไหนเพิ่มเติม'),
          },
          date: getStr('Created Date'),
        };
      });

      setData(mappedData);
      setLoading(false);
      setAnalyzing(true);
      try {
        const res = await analyzeTrainingScores(mappedData);
        setAnalysis(res);
      } catch (err) {
        console.error("AI Analysis error:", err);
      } finally {
        setAnalyzing(false);
      }
    };
    reader.readAsBinaryString(file);
  };

  return (
    <div className="min-h-screen bg-[#fcfdfe]">
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl text-white">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <h1 className="text-lg font-bold text-gray-900">Training Dashboard</h1>
        </div>
        {data.length > 0 && (
          <button onClick={() => { setData([]); setAnalysis(null); }} className="text-sm text-gray-500 hover:text-red-600 flex items-center gap-2">
            <RefreshCcw className="w-4 h-4" /> Reset Data
          </button>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {data.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
              <FileSpreadsheet className="w-10 h-10 text-indigo-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">อัพโหลดไฟล์ประเมินผลการอบรม</h2>
            <p className="text-gray-500 max-w-sm mb-8">รองรับไฟล์ Excel และ CSV จากระบบประเมินผล เพื่อสร้าง Dashboard และวิเคราะห์ด้วย AI</p>
            <label className="cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-100 flex items-center gap-2">
              <Upload className="w-5 h-5" /> เลือกไฟล์ Excel/CSV
              <input type="file" accept=".xlsx, .xls, .csv" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <StatsCards stats={stats} />
            <Insights analysis={analysis} loading={analyzing} />
            <Charts data={data} />
            
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold text-gray-800">ความคิดเห็นและความรู้สึก</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input 
                    type="text" placeholder="ค้นหา..." 
                    className="pl-9 pr-4 py-2 border border-gray-100 rounded-lg text-sm w-64 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 text-left">
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">องค์กร</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">พัฒนาการ</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">ความรู้สึก</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">อยากเรียนเพิ่ม</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {data.filter(p => p.organization.includes(searchTerm) || p.comments.feelings.includes(searchTerm)).map((p) => (
                      <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-gray-700">{p.organization || 'ไม่ระบุ'}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className="flex items-center gap-2">
                            {p.preKnowledge} <span className="text-gray-400">→</span> <span className="font-bold text-indigo-600">{p.postKnowledge}</span>
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 italic">"{p.comments.feelings || '-'}"</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{p.comments.future || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {loading && (
        <div className="fixed inset-0 bg-white/60 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-indigo-900 font-bold">กำลังประมวลผลข้อมูล...</p>
        </div>
      )}
    </div>
  );
};

export default App;
