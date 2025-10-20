export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'standard';
  organization: string;
  avatar?: string;
}

export interface Organization {
  id: string;
  name: string;
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  tier: 'basic' | 'professional' | 'enterprise';
  memberCount: number;
}

export interface Subscription {
  id: string;
  plan: string;
  status: 'active' | 'cancelled' | 'expired';
  billingCycle: 'monthly' | 'yearly';
  amount: number;
  nextBillingDate: string;
  startDate: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive';
  joinedDate: string;
  totalSpent: number;
}

export interface MetricCard {
  title: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down';
  icon: any;
}

export interface NavItem {
  name: string;
  path: string;
  icon: any;
  adminOnly?: boolean;
}
