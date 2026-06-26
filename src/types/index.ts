// 用户输入类型
export interface UserProfile {
  schoolTier: SchoolTier;
  gpa: number;            // 百分制，如 85
  major: Major;
  ielts: number | null;   // 如 6.5，可选
  toefl: number | null;   // 如 90，可选
  budget: BudgetRange;
  targetCountries: Country[];
}

export type SchoolTier = '双非一本' | '二本' | '独立学院/民办' | '专科升本';

export type Major =
  | '商科/管理'
  | '计算机/IT'
  | '工程'
  | '人文社科'
  | '艺术设计'
  | '理科'
  | '医学/护理'
  | '教育'
  | '法学';

export type BudgetRange = '10万以下' | '10-20万' | '20-30万' | '30-40万' | '40万以上';

export type Country = '英国' | '澳洲' | '香港' | '新加坡' | '爱尔兰' | '新西兰' | '马来西亚';

// 对双非友好度
export type DoubleNonFriendly = '非常友好' | '友好' | '一般' | '不友好';

// 学校数据
export interface School {
  id: string;
  nameZh: string;
  nameEn: string;
  country: Country;
  qsRank: number | null;          // QS 排名，null 表示无排名
  tier: '顶尖' | '知名' | '区域强校';
  gpaMin: number;                  // 最低 GPA 要求（百分制）
  gpaCompetitive: number;          // 有竞争力的 GPA
  ieltsMin: number;                // 最低雅思要求
  ieltsTypical: number;            // 典型录取雅思
  tuitionMin: number;              // 学费下限（人民币/年）
  tuitionMax: number;              // 学费上限（人民币/年）
  livingCost: number;              // 生活费（人民币/年）
  doubleNonFriendly: DoubleNonFriendly;
  strongMajors: Major[];           // 强势专业
  notes: string;                   // 备注
}

// 匹配结果
export interface SchoolMatch {
  school: School;
  score: number;                   // 0-100
  tier: '冲刺' | '匹配' | '保底';
  details: {
    gpaScore: number;              // 0-35
    bgScore: number;               // 0-25
    budgetScore: number;           // 0-25
    languageScore: number;         // 0-15
  };
}

export interface AssessmentResult {
  userProfile: UserProfile;
  matches: SchoolMatch[];
  reach: SchoolMatch[];    // 冲刺
  match: SchoolMatch[];     // 匹配
  safety: SchoolMatch[];    // 保底
}
