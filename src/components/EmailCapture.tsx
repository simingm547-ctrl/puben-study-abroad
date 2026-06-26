'use client';

import React, { useState } from 'react';

interface Props {
  onClose: () => void;
}

export default function EmailCapture({ onClose }: Props) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || !email.includes('.')) {
      setError('请输入有效的邮箱地址');
      return;
    }
    // TODO: 接入邮件服务（如 Resend / Mailchimp）
    console.log('Email captured:', email);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 md:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl leading-none"
        >
          ✕
        </button>

        {!submitted ? (
          <>
            <span className="text-4xl">📬</span>
            <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">解锁完整选校报告</h3>
            <p className="text-gray-500 text-sm mb-6">
              输入邮箱即可查看全部 {15}+ 所匹配院校，我们也会不定期分享留学干货到你的邮箱～
            </p>

            <form onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-400 focus:outline-none text-gray-900 mb-2"
              />
              {error && <p className="text-red-500 text-xs mb-2">{error}</p>}
              <button
                type="submit"
                className="w-full py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-colors mt-2"
              >
                解锁完整报告 →
              </button>
            </form>

            <p className="text-xs text-gray-400 mt-4 text-center">
              我们尊重你的隐私，不会发送垃圾邮件
            </p>
          </>
        ) : (
          <div className="text-center py-4">
            <span className="text-5xl">🎉</span>
            <h3 className="text-xl font-bold text-gray-900 mt-4 mb-2">报告已解锁！</h3>
            <p className="text-gray-500 text-sm mb-4">
              完整报告已发送到 <strong>{email}</strong>，请注意查收～
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-colors"
            >
              返回查看
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
