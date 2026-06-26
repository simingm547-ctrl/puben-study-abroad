'use client';

import React, { useState } from 'react';
import { AssessmentResult } from '@/types';
import SchoolCard from './SchoolCard';
import EmailCapture from './EmailCapture';

interface Props {
  result: AssessmentResult;
}

export default function Results({ result }: Props) {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // 免费用户每档只显示前 3 所
  const FREE_LIMIT = 3;
  const displayReach = result.reach.slice(0, FREE_LIMIT);
  const displayMatch = result.match.slice(0, FREE_LIMIT);
  const displaySafety = result.safety.slice(0, FREE_LIMIT);
  const hiddenCount = result.matches.length - displayReach.length - displayMatch.length - displaySafety.length;

  if (result.matches.length === 0) {
    return (
      <section className="max-w-2xl mx-auto px-4 py-12 text-center">
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <span className="text-5xl">🔍</span>
          <h3 className="text-xl font-bold text-gray-900 mt-4 mb-2">没有找到完全匹配的学校</h3>
          <p className="text-gray-500">试试调整目标国家或预算范围，或者放宽条件</p>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-4xl mx-auto px-4 py-8 md:py-12">
      {/* 用户画像摘要 */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-5 md:p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">📊 你的选校报告</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="inline-flex items-center gap-1 bg-gray-100 rounded-full px-3 py-1.5">
            🏫 {result.userProfile.schoolTier}
          </span>
          <span className="inline-flex items-center gap-1 bg-gray-100 rounded-full px-3 py-1.5">
            📈 均分 {result.userProfile.gpa}
          </span>
          <span className="inline-flex items-center gap-1 bg-gray-100 rounded-full px-3 py-1.5">
            {result.userProfile.major}
          </span>
          <span className="inline-flex items-center gap-1 bg-gray-100 rounded-full px-3 py-1.5">
            💰 {result.userProfile.budget}
          </span>
          {result.userProfile.ielts && (
            <span className="inline-flex items-center gap-1 bg-gray-100 rounded-full px-3 py-1.5">
              🗣️ 雅思 {result.userProfile.ielts}
            </span>
          )}
          <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-700 rounded-full px-3 py-1.5 font-medium">
            🗺️ {result.userProfile.targetCountries.join(' / ')}
          </span>
        </div>
      </div>

      {/* 结果概览 */}
      <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8">
        {[
          { label: '冲刺', count: result.reach.length, color: 'text-red-500', data: result.reach },
          { label: '匹配', count: result.match.length, color: 'text-yellow-500', data: result.match },
          { label: '保底', count: result.safety.length, color: 'text-green-500', data: result.safety },
        ].map((item) => (
          <a
            key={item.label}
            href={`#section-${item.label}`}
            className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 text-center hover:shadow-lg transition-shadow"
          >
            <div className={`text-2xl md:text-3xl font-extrabold ${item.color}`}>
              {item.count}
            </div>
            <div className="text-sm text-gray-500 mt-1">{item.label}院校</div>
          </a>
        ))}
      </div>

      {/* 保底 */}
      {displaySafety.length > 0 && (
        <div id="section-保底" className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            🟢 保底院校
            <span className="text-sm font-normal text-gray-400">
              （稳录，均分/背景远超要求）
            </span>
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {displaySafety.map((m) => (
              <div key={m.school.id} onClick={() => toggleExpand(m.school.id)} className="cursor-pointer">
                <SchoolCard match={m} showDetails={expanded[m.school.id]} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 匹配 */}
      {displayMatch.length > 0 && (
        <div id="section-匹配" className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            🟡 匹配院校
            <span className="text-sm font-normal text-gray-400">
              （正常发挥能录，背景基本达标）
            </span>
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {displayMatch.map((m) => (
              <div key={m.school.id} onClick={() => toggleExpand(m.school.id)} className="cursor-pointer">
                <SchoolCard match={m} showDetails={expanded[m.school.id]} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 冲刺 */}
      {displayReach.length > 0 && (
        <div id="section-冲刺" className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            🔴 冲刺院校
            <span className="text-sm font-normal text-gray-400">
              （拼一拼，需要软实力加成）
            </span>
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {displayReach.map((m) => (
              <div key={m.school.id} onClick={() => toggleExpand(m.school.id)} className="cursor-pointer">
                <SchoolCard match={m} showDetails={expanded[m.school.id]} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 解锁完整报告 */}
      {hiddenCount > 0 && (
        <div className="bg-gradient-to-r from-primary-50 to-warm-50 rounded-3xl border-2 border-primary-200 border-dashed p-6 md:p-8 text-center">
          <span className="text-4xl">🔒</span>
          <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">
            还有 {hiddenCount} 所学校被隐藏了
          </h3>
          <p className="text-gray-500 mb-6 max-w-md mx-auto">
            输入邮箱即可解锁完整报告，包括所有冲刺/匹配/保底院校，以及详细的录取分析
          </p>
          <button
            onClick={() => setShowEmailModal(true)}
            className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-bold px-6 py-3 rounded-2xl shadow-lg shadow-primary-200 transition-all duration-300"
          >
            ✉️ 免费解锁完整报告
          </button>
        </div>
      )}

      {showEmailModal && <EmailCapture onClose={() => setShowEmailModal(false)} />}
    </section>
  );
}
