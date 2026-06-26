'use client';

import React from 'react';

export default function Hero() {
  const scrollToForm = () => {
    document.getElementById('assessment-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-warm-50 py-16 md:py-24">
      {/* 背景装饰 */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-100 rounded-full opacity-30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-warm-200 rounded-full opacity-20 blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-primary-200 rounded-full px-4 py-1.5 mb-6 text-sm text-primary-600 font-medium">
          <span>🎓</span>
          专为普本/双非同学打造
        </div>

        {/* 主标题 */}
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
          普本留学
          <span className="text-primary-500">选校定位器</span>
        </h1>

        {/* 副标题 */}
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          输入你的背景，<span className="font-semibold text-gray-800">3秒</span> 生成专属选校方案
          <br className="hidden md:block" />
          覆盖英澳港新等热门留学地，帮你找到最适合的学校
        </p>

        {/* CTA */}
        <button
          onClick={scrollToForm}
          className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-lg shadow-primary-200 hover:shadow-xl hover:shadow-primary-300 transition-all duration-300 transform hover:-translate-y-0.5"
        >
          免费测评
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>

        {/* 数据亮点 */}
        <div className="flex justify-center gap-8 md:gap-12 mt-10 text-sm text-gray-500">
          <div className="flex items-center gap-1.5">
            <span className="text-lg">🗺️</span>
            覆盖 7 个国家/地区
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-lg">🏫</span>
            包含 40+ 所院校
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-lg">⚡</span>
            3 秒出结果
          </div>
        </div>
      </div>
    </section>
  );
}
