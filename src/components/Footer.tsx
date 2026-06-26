import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white mt-16">
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* 品牌 */}
          <div className="text-center md:text-left">
            <h4 className="text-sm font-bold text-gray-900">
              🎓 普本留学选校定位器
            </h4>
            <p className="text-xs text-gray-400 mt-1">
              专为普本/双非同学打造的免费选校工具
            </p>
          </div>

          {/* 引导关注 */}
          <div className="flex items-center gap-4 text-sm">
            <a
              href="#"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors font-medium"
              target="_blank"
              rel="noopener noreferrer"
            >
              📕 关注小红书
            </a>
            <a
              href="#"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-green-50 text-green-600 hover:bg-green-100 transition-colors font-medium"
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 加微信咨询
            </a>
          </div>
        </div>

        <div className="text-center text-xs text-gray-300 mt-6">
          © {new Date().getFullYear()} 普本留学选校定位器 · 数据仅供参考，具体以学校官网为准
        </div>
      </div>
    </footer>
  );
}
