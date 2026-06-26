// 匹配算法：对每所学校进行多维度评分

import { UserProfile, School, SchoolMatch, AssessmentResult } from '@/types';

/**
 * GPA 匹配度评分（0-35分）
 */
function scoreGPA(userGPA: number, school: School): number {
  if (userGPA >= school.gpaCompetitive) return 35;
  if (userGPA >= school.gpaMin) {
    // 在最低和竞争之间，线性插值
    const ratio = (userGPA - school.gpaMin) / (school.gpaCompetitive - school.gpaMin);
    return Math.round(15 + ratio * 20); // 15-34分
  }
  // 低于最低要求
  const gap = school.gpaMin - userGPA;
  const penalty = Math.round(gap * 70); // 每低0.1扣7分 → 每低1分扣70分
  return Math.max(0, 15 - penalty);
}

/**
 * 本科背景匹配度（0-25分）
 */
function scoreBackground(tier: UserProfile['schoolTier'], school: School): number {
  const friendlyMap: Record<string, number> = {
    '非常友好': 25,
    '友好': 20,
    '一般': 12,
    '不友好': 5,
  };
  return friendlyMap[school.doubleNonFriendly] ?? 12;
}

/**
 * 预算匹配度（0-25分）
 */
function scoreBudget(userBudget: UserProfile['budget'], school: School): number {
  const budgetMap: Record<string, number> = {
    '10万以下': 10,
    '10-20万': 20,
    '20-30万': 30,
    '30-40万': 40,
    '40万以上': 50,
  };
  const budgetMax = budgetMap[userBudget] ?? 30;
  const totalCost = school.tuitionMin + school.livingCost;

  if (budgetMax >= totalCost) return 25;
  // 超支比例
  const overRatio = (totalCost - budgetMax) / budgetMax;
  if (overRatio <= 0.2) return 15;
  if (overRatio <= 0.5) return 8;
  return 3;
}

/**
 * 语言成绩匹配度（0-15分）
 */
function scoreLanguage(userProfile: UserProfile, school: School): number {
  const ielts = userProfile.ielts;
  if (ielts === null) return 8; // 未提供，给中等分

  if (ielts >= school.ieltsTypical) return 15;
  if (ielts >= school.ieltsMin) return 12;
  const gap = school.ieltsMin - ielts;
  if (gap <= 0.5) return 10;
  if (gap <= 1.0) return 5;
  return 2;
}

/**
 * 对单所学校进行完整评分
 */
function matchSchool(userProfile: UserProfile, school: School): SchoolMatch {
  const gpaScore = scoreGPA(userProfile.gpa, school);
  const bgScore = scoreBackground(userProfile.schoolTier, school);
  const budgetScore = scoreBudget(userProfile.budget, school);
  const languageScore = scoreLanguage(userProfile, school);

  const totalScore = gpaScore + bgScore + budgetScore + languageScore;

  let tier: SchoolMatch['tier'];
  if (totalScore >= 75) {
    tier = '保底';
  } else if (totalScore >= 55) {
    tier = '匹配';
  } else {
    tier = '冲刺';
  }

  return {
    school,
    score: totalScore,
    tier,
    details: {
      gpaScore,
      bgScore,
      budgetScore,
      languageScore,
    },
  };
}

/**
 * 过滤 + 评分 + 排序所有学校
 */
export function assessUser(userProfile: UserProfile, schools: School[]): AssessmentResult {
  // 只保留目标国家的学校
  const filteredSchools = schools.filter((s) =>
    userProfile.targetCountries.includes(s.country)
  );

  // 评分
  const matches = filteredSchools
    .map((s) => matchSchool(userProfile, s))
    .sort((a, b) => b.score - a.score);

  // 分类
  const safety = matches.filter((m) => m.tier === '保底');
  const match = matches.filter((m) => m.tier === '匹配');
  const reach = matches.filter((m) => m.tier === '冲刺');

  return {
    userProfile,
    matches,
    reach,
    match,
    safety,
  };
}
