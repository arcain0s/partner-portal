import type { Organization, Subscription, Customer } from '../types';

export const mockOrganizations: Organization[] = [
  {
    id: '1',
    name: 'Acme Corporation',
    status: 'active',
    createdAt: '2024-01-15',
    tier: 'enterprise',
    memberCount: 45
  },
  {
    id: '2',
    name: 'Tech Startup Inc',
    status: 'active',
    createdAt: '2024-03-20',
    tier: 'professional',
    memberCount: 12
  },
  {
    id: '3',
    name: 'Digital Agency',
    status: 'pending',
    createdAt: '2024-10-01',
    tier: 'basic',
    memberCount: 5
  }
];

export const mockSubscription: Subscription = {
  id: 'sub_1',
  plan: 'Enterprise Plan',
  status: 'active',
  billingCycle: 'yearly',
  amount: 29999,
  nextBillingDate: '2026-01-15',
  startDate: '2024-01-15'
};

export const mockCustomers: Customer[] = [
  {
    id: 'c1',
    name: 'Global Tech Solutions',
    email: 'contact@globaltech.com',
    status: 'active',
    joinedDate: '2024-02-10',
    totalSpent: 125000
  },
  {
    id: 'c2',
    name: 'Innovation Labs',
    email: 'hello@innovationlabs.com',
    status: 'active',
    joinedDate: '2024-03-15',
    totalSpent: 87500
  },
  {
    id: 'c3',
    name: 'Cloud Services Co',
    email: 'info@cloudservices.com',
    status: 'active',
    joinedDate: '2024-04-20',
    totalSpent: 64200
  },
  {
    id: 'c4',
    name: 'Data Analytics Pro',
    email: 'support@dataanalytics.com',
    status: 'inactive',
    joinedDate: '2023-12-01',
    totalSpent: 45800
  }
];

export const mockMetrics = {
  totalRevenue: 1245800,
  revenueChange: 12.5,
  activeCustomers: 156,
  customersChange: 8.2,
  conversionRate: 24.8,
  conversionChange: -2.3,
  avgDealSize: 7985,
  dealSizeChange: 15.7
};

export const monthlyData = [
  { month: 'Jan', revenue: 98000, customers: 42 },
  { month: 'Feb', revenue: 105000, customers: 48 },
  { month: 'Mar', revenue: 112000, customers: 52 },
  { month: 'Apr', revenue: 125000, customers: 58 },
  { month: 'May', revenue: 138000, customers: 64 },
  { month: 'Jun', revenue: 145000, customers: 71 },
  { month: 'Jul', revenue: 152000, customers: 78 },
  { month: 'Aug', revenue: 168000, customers: 89 },
  { month: 'Sep', revenue: 178000, customers: 102 },
  { month: 'Oct', revenue: 195000, customers: 126 },
  { month: 'Nov', revenue: 215000, customers: 142 },
  { month: 'Dec', revenue: 245000, customers: 156 }
];
