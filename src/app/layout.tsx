import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '普本留学选校定位器 | 免费选校测评',
  description:
    '专为双非/普本同学打造的留学选校工具。输入GPA、专业、预算，3秒生成专属选校方案，覆盖英澳港新等热门留学地。',
  keywords: ['留学选校', '双非留学', '普本留学', '出国留学', '留学定位', '选校工具'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
