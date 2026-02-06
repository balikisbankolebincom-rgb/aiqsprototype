
import React from 'react';

export interface Project {
  id: string;
  name: string;
  type: string;
  sector: string;
  location: string;
  stage: string;
  status: 'Active' | 'Inactive';
  owner: string;
}

export interface CostItem {
  icms2: string;
  item: string;
  contractSum: number;
  certifiedPayments: number;
  accruedPayments: number;
  totalExpenditure: number;
  varianceTotal: number;
  variancePeriod: number;
  updatedAt: string;
  updatedBy: string;
}

export interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  children?: NavItem[];
}