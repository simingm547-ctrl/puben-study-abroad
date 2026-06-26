'use client';

import React from 'react';
import { SchoolMatch } from '@/types';

interface Props {
  match: SchoolMatch;
  showDetails?: boolean;
}

const TIER_CONFIG = {
  '冲刺': {
    bg: 'bg-red-50 border-red-200',
    badge: 'bg-red-100 text-red-700',
    emoji: '🔴',
    label: '冲刺',
  },
  '匹配': {
    bg: 'bg-yellow-50 border-yellow-200',
    badge: 'bg-yellow-100 text-yellow-700',
    emoji: '🟡',
    label: '匹配',
  },
  '保底': {
    bg: 'bg-green-50 border-green-200',
    badge: 'bg-green-100 text-green-700',
    emoji: '🟢',
    label: '保底',
  },
};

const FRIENDLY_COLOR: Record<string, string> = {
  '非常友好': 'text-green-600',
  '友好': 'text-green-500',
  '一般': 'text-yellow-600',
  '不友好': 'text-red-500',
};

export default function SchoolCard({ match, showDetails = false }: Props) {
  const { school, score, tier, details } = match;
  const config = TIER_CONFIG[tier];

  return (
    <div className={`rounded-2xl border-2 p-5 transition-all duration-300 hover:shadow-md ${config.bg}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${config.badge}`}>
              {config.emoji} {config.label}
            </span>
            {school.qsRank && (
              <span className="text-xs text-gray-400">QS #{school.qsRank}</span>
            )}
          </div>
          <h3 className="text-lg font-bold text-gray-900">{school.nameZh}</h3>
          <p className="text-xs text-gray-400">{school.nameEn}</p>
        </div>
        <div className="text-center">
          <div className="text-2xl font-extrabold text-primary-500">{score}</div>
          <div className="text-xs text-gray-400">匹配度</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
        <div className="flex items-center gap-1">
          <span className="text-gray-400">💰</span>
          <span className="text-gray-600">学费 {school.tuitionMin}-{school.tuitionMax}万/年</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-gray-400">🏠</span>
          <span className="text-gray-600">生活费 {school.livingCost}万/年</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-gray-400">📊</span>
          <span className="text-gray-600">GPA≥{school.gpaMin}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-gray-400">🗣️</span>
          <span className="text-gray-600">雅思 {school.ieltsMin}+</span>
        </div>
      </div>

      {/* 双非友好度 */}
      <div className="flex items-center gap-1 mb-2 text-sm">
        <span className="text-gray-400">对双非：</span>
        <span className={`font-semibold ${FRIENDLY_COLOR[school.doubleNonFriendly]}`}>
          {school.doubleNonFriendly}
        </span>
      </div>

      {/* 备注 */}
      <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">
        💡 {school.notes}
      </p>

      {/* 详情评分条（可选） */}
      {showDetails && (
        <div className="border-t border-gray-200 pt-3 mt-2 space-y-1.5">
          {[
            { label: 'GPA匹配', score: details.gpaScore, max: 35 },
            { label: '背景匹配', score: details.bgScore, max: 25 },
            { label: '预算匹配', score: details.budgetScore, max: 25 },
            { label: '语言匹配', score: details.languageScore, max: 15 },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-xs">
              <span className="w-16 text-gray-500">{item.label}</span>
              <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-400 rounded-full transition-all duration-500"
                  style={{ width: `${(item.score / item.max) * 100}%` }}
                />
              </div>
              <span className="w-10 text-right text-gray-600 font-medium">
                {item.score}/{item.max}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
