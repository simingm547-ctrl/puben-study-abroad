'use client';

import React, { useState, useRef } from 'react';
import Hero from '@/components/Hero';
import AssessmentForm from '@/components/AssessmentForm';
import Results from '@/components/Results';
import Footer from '@/components/Footer';
import { UserProfile, AssessmentResult } from '@/types';
import { schools } from '@/data/schools';
import { assessUser } from '@/lib/matching';

const DEFAULT_PROFILE: UserProfile = {
  schoolTier: '双非一本',
  gpa: 80,
  major: '商科/管理',
  ielts: null,
  toefl: null,
  budget: '20-30万',
  targetCountries: ['英国'],
};

export default function Home() {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleSubmit = () => {
    const r = assessUser(profile, schools);
    setResult(r);
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <main>
      <Hero />
      <AssessmentForm userProfile={profile} onChange={setProfile} onSubmit={handleSubmit} />

      {result && (
        <div ref={resultRef}>
          <Results result={result} />
        </div>
      )}

      <Footer />
    </main>
  );
}
