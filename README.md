# Training Performance Dashboard

Dashboard สำหรับวิเคราะห์ผลการอบรมด้วย AI โดยใช้ OpenAI GPT-4o-mini

## Features

- 📊 แสดงสถิติและกราฟผลการอบรม
- 🤖 วิเคราะห์ข้อมูลด้วย AI (OpenAI GPT-4o-mini)
- 📈 แสดงสถิติเปรียบเทียบก่อน-หลังอบรม
- 💡 Insights และข้อเสนอแนะจาก AI
- 📱 Responsive Design

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Charts**: Recharts
- **AI**: OpenAI GPT-4o-mini
- **Icons**: Lucide React
- **Deployment**: Vercel

## Prerequisites

- Node.js 18+ 
- npm หรือ yarn
- OpenAI API Key ([Get one here](https://platform.openai.com/api-keys))

## Local Development

1. **Clone repository**
   ```bash
   git clone <your-repo-url>
   cd training-performance-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   
   สร้างไฟล์ `.env.local` ใน root directory:
   ```env
   OPENAI_API_KEY=sk-your-openai-api-key-here
   ```
   
   **หมายเหตุ**: สำหรับ local development ไม่จำเป็นต้องใช้ `VITE_` prefix เพราะ API calls ไปที่ server-side routes

4. **Run development server**
   ```bash
   npm run dev
   ```
   
   เปิดเบราว์เซอร์ที่ `http://localhost:3000`

5. **Build for production**
   ```bash
   npm run build
   ```

## Deployment to Vercel

### Method 1: Deploy via Vercel Dashboard

1. Push code ไปที่ GitHub repository
2. ไปที่ [Vercel Dashboard](https://vercel.com/dashboard)
3. คลิก "Add New Project"
4. Import repository จาก GitHub
5. ตั้งค่า Environment Variables:
   - `OPENAI_API_KEY` = your OpenAI API key
6. คลิก "Deploy"

### Method 2: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. ตั้งค่า Environment Variables:
   ```bash
   vercel env add OPENAI_API_KEY
   ```

### Environment Variables สำหรับ Vercel

ตั้งค่าใน Vercel Dashboard > Project Settings > Environment Variables:

- **OPENAI_API_KEY**: OpenAI API key ของคุณ (required)

## Project Structure

```
├── api/              # Vercel Serverless Functions
│   ├── analyze.ts   # API endpoint สำหรับวิเคราะห์ข้อมูล
│   └── chat.ts       # API endpoint สำหรับ chat (optional)
├── components/       # React components
│   ├── Charts.tsx
│   ├── Insights.tsx
│   └── StatsCards.tsx
├── services/         # Service layer
│   └── openaiService.ts
├── App.tsx          # Main app component
├── types.ts         # TypeScript types
└── vite.config.ts   # Vite configuration
```

## Usage

1. อัพโหลดไฟล์ Excel/CSV ที่มีข้อมูลผลการอบรม
2. ระบบจะประมวลผลและแสดง Dashboard พร้อมสถิติ
3. AI จะวิเคราะห์ข้อมูลและให้ Insights อัตโนมัติ

## License

MIT

## Support

หากมีปัญหาหรือคำถาม กรุณาเปิด Issue ใน GitHub repository
