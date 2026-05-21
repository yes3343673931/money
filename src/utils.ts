export const formatCurrency = (amount: number, currency: string = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

  if (diffDays === 0 || (diffDays === 1 && now.getDate() === date.getDate())) {
    return 'Today';
  } else if (diffDays === 1 || (diffDays === 2 && now.getDate() - 1 === date.getDate())) {
    return 'Yesterday';
  }
  
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: now.getFullYear() !== date.getFullYear() ? 'numeric' : undefined
  }).format(date);
};

export const CATEGORIES = [
  'Food 餐饮', 'Transport 交通', 'Shopping 购物', 'Entertainment 娱乐', 'Bills 账单', 
  'Education 教育', 'Health 医疗', 'Travel 旅行', 'Salary 薪水', 'Freelance 兼职', 'Investment 投资', 'Other 其他'
];

export const PAYMENT_METHODS = [
  'Cash 现金', 'Credit Card 信用卡', 'Bank Account 银行账户', 'Digital Wallet 数字钱包'
];

export const CATEGORY_COLORS: Record<string, string> = {
  'Food 餐饮': '#F59E0B',
  'Transport 交通': '#3B82F6',
  'Shopping 购物': '#EC4899',
  'Entertainment 娱乐': '#8B5CF6',
  'Bills 账单': '#EF4444',
  'Education 教育': '#F97316',
  'Health 医疗': '#10B981',
  'Travel 旅行': '#06B6D4',
  'Salary 薪水': '#3ECF8E',
  'Freelance 兼职': '#14B8A6',
  'Investment 投资': '#6366F1',
  'Other 其他': '#6B7280'
};
