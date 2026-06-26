'use client';

import React from 'react';
import { UserProfile, SchoolTier, Major, BudgetRange, Country } from '@/types';

interface Props {
  userProfile: UserProfile;
  onChange: (profile: UserProfile) => void;
  onSubmit: () => void;
}

const SCHOOL_TIERS: { value: SchoolTier; label: string }[] = [
  { value: '双非一本', label: '双非一本' },
  { value: '二本', label: '二本' },
  { value: '独立学院/民办', label: '独立学院/民办' },
  { value: '专科升本', label: '专科升本' },
];

const MAJORS: { value: Major; label: string; emoji: string }[] = [
  { value: '商科/管理', label: '商科/管理', emoji: '💼' },
  { value: '计算机/IT', label: '计算机/IT', emoji: '💻' },
  { value: '工程', label: '工程', emoji: '⚙️' },
  { value: '人文社科', label: '人文社科', emoji: '📚' },
  { value: '艺术设计', label: '艺术设计', emoji: '🎨' },
  { value: '理科', label: '理科', emoji: '🔬' },
  { value: '医学/护理', label: '医学/护理', emoji: '🏥' },
  { value: '教育', label: '教育', emoji: '📖' },
  { value: '法学', label: '法学', emoji: '⚖️' },
];

const BUDGETS: { value: BudgetRange; label: string }[] = [
  { value: '10万以下', label: '10万以下' },
  { value: '10-20万', label: '10-20万/年' },
  { value: '20-30万', label: '20-30万/年' },
  { value: '30-40万', label: '30-40万/年' },
  { value: '40万以上', label: '40万以上/年' },
];

const COUNTRIES: { value: Country; label: string; emoji: string }[] = [
  { value: '英国', label: '英国', emoji: '🇬🇧' },
  { value: '澳洲', label: '澳洲', emoji: '🇦🇺' },
  { value: '香港', label: '香港', emoji: '🇭🇰' },
  { value: '新加坡', label: '新加坡', emoji: '🇸🇬' },
  { value: '爱尔兰', label: '爱尔兰', emoji: '🇮🇪' },
  { value: '新西兰', label: '新西兰', emoji: '🇳🇿' },
  { value: '马来西亚', label: '马来西亚', emoji: '🇲🇾' },
];

const GPA_MARKS = [
  { value: 60, label: '60' },
  { value: 65, label: '65' },
  { value: 70, label: '70' },
  { value: 72, label: '72' },
  { value: 75, label: '75' },
  { value: 78, label: '78' },
  { value: 80, label: '80' },
  { value: 82, label: '82' },
  { value: 85, label: '85' },
  { value: 88, label: '88' },
  { value: 90, label: '90' },
  { value: 92, label: '92' },
  { value: 95, label: '95' },
];

export default function AssessmentForm({ userProfile, onChange, onSubmit }: Props) {
  const update = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
    onChange({ ...userProfile, [key]: value });
  };

  const toggleCountry = (country: Country) => {
    const current = userProfile.targetCountries;
    const next = current.includes(country)
      ? current.filter((c) => c !== country)
      : [...current, country];
    update('targetCountries', next);
  };

  const canSubmit =
    userProfile.targetCountries.length > 0 && userProfile.gpa >= 60;

  return (
    <section id="assessment-form" className="max-w-2xl mx-auto px-4 py-12 md:py-16">
      <div className="bg-white rounded-3xl shadow-xl shadow-gray-100 border border-gray-100 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">📋 填写你的背景</h2>
        <p className="text-gray-500 mb-8 text-sm">信息填得越准，结果越靠谱 ✨</p>

        {/* 本科层次 */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            本科院校层次 <span className="text-primary-500">*</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {SCHOOL_TIERS.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => update('schoolTier', t.value)}
                className={`px-3 py-2.5 rounded-xl text-sm font-medium border-2 transition-all duration-200 ${
                  userProfile.schoolTier === t.value
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* GPA */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            均分（百分制）<span className="text-primary-500">*</span>
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="60"
              max="95"
              value={userProfile.gpa}
              onChange={(e) => update('gpa', Number(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
            />
            <span className="text-2xl font-bold text-primary-500 min-w-[3rem] text-center">
              {userProfile.gpa}
            </span>
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-1 px-1">
            {GPA_MARKS.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => update('gpa', m.value)}
                className={`hover:text-primary-500 transition-colors ${
                  userProfile.gpa === m.value ? 'text-primary-500 font-bold' : ''
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* 专业方向 */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">专业方向</label>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
            {MAJORS.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => update('major', m.value)}
                className={`px-2 py-2.5 rounded-xl text-xs font-medium border-2 transition-all duration-200 ${
                  userProfile.major === m.value
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                <span className="block text-base mb-0.5">{m.emoji}</span>
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* 语言成绩 */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            雅思成绩 <span className="text-gray-400 font-normal">（可选）</span>
          </label>
          <div className="flex gap-3">
            {[5.0, 5.5, 6.0, 6.5, 7.0, 7.5, null].map((score) => (
              <button
                key={score ?? 'none'}
                type="button"
                onClick={() => update('ielts', score)}
                className={`flex-1 py-2 rounded-xl text-sm font-medium border-2 transition-all duration-200 ${
                  userProfile.ielts === score
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                {score ?? '暂无'}
              </button>
            ))}
          </div>
        </div>

        {/* 预算 */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">预算范围</label>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
            {BUDGETS.map((b) => (
              <button
                key={b.value}
                type="button"
                onClick={() => update('budget', b.value)}
                className={`py-2.5 rounded-xl text-sm font-medium border-2 transition-all duration-200 ${
                  userProfile.budget === b.value
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        {/* 目标国家 */}
        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            目标国家/地区 <span className="text-primary-500">*</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {COUNTRIES.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => toggleCountry(c.value)}
                className={`py-2.5 rounded-xl text-sm font-medium border-2 transition-all duration-200 ${
                  userProfile.targetCountries.includes(c.value)
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                {c.emoji} {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* 提交按钮 */}
        <button
          onClick={onSubmit}
          disabled={!canSubmit}
          className={`w-full py-4 rounded-2xl text-lg font-bold transition-all duration-300 ${
            canSubmit
              ? 'bg-primary-500 text-white shadow-lg shadow-primary-200 hover:bg-primary-600 hover:shadow-xl hover:shadow-primary-300 transform hover:-translate-y-0.5'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {canSubmit ? '🎯 生成选校方案' : '请填写必填项'}
        </button>
      </div>
    </section>
  );
}
