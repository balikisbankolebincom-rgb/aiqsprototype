
import React from 'react';
import { Home, LayoutDashboard, Briefcase, FileText, Settings, Users, PieChart, Activity } from 'lucide-react';
import { Project, CostItem } from './types';

export const COLORS = {
  primary: '#22c55e', // Emerald green from screenshots
  sidebar: '#111111',
  sidebarHover: '#1a1a1a',
  background: '#f9fafb',
  text: '#111827',
  muted: '#6b7280'
};

export const PROJECTS: Project[] = [
  { id: '1', name: 'Albert house', type: 'Refurbishment', sector: 'Residential', location: 'Lone Lane, London SE1 7JB', stage: 'Initial', status: 'Active', owner: 'Patrick King' },
  { id: '2', name: 'Albert house', type: 'Refurbishment', sector: 'Residential', location: 'Lone Lane, London SE1 7JB', stage: 'Initial', status: 'Active', owner: 'Patrick King' },
  { id: '3', name: 'Albert house', type: 'Refurbishment', sector: 'Residential', location: 'Lone Lane, London SE1 7JB', stage: 'Initial', status: 'Active', owner: 'Patrick King' },
  { id: '4', name: 'Albert house', type: 'Refurbishment', sector: 'Residential', location: 'Lone Lane, London SE1 7JB', stage: 'Initial', status: 'Inactive', owner: 'Patrick King' },
];

export const COST_BREAKDOWN_DATA: CostItem[] = [
  { icms2: '1.01.000.000', item: 'Site aquisition', contractSum: 6000, certifiedPayments: 3285, accruedPayments: 3285, totalExpenditure: 3285, varianceTotal: 0, variancePeriod: 0, updatedAt: '12/22/2025', updatedBy: 'Patrick' },
  { icms2: '1.02.000.000', item: 'Administrative, finance, legal and marketing expenses', contractSum: 5000, certifiedPayments: 1095, accruedPayments: 1095, totalExpenditure: 1095, varianceTotal: 0, variancePeriod: 0, updatedAt: '12/22/2025', updatedBy: 'Patrick' },
  { icms2: '2.01.000.000', item: 'Demolition, site preparation and formation', contractSum: 5000, certifiedPayments: 0, accruedPayments: 0, totalExpenditure: 0, varianceTotal: 0, variancePeriod: 0, updatedAt: '12/22/2025', updatedBy: 'Patrick' },
  { icms2: '2.02.000.000', item: 'Substructure', contractSum: 5000, certifiedPayments: 0, accruedPayments: 0, totalExpenditure: 0, varianceTotal: 0, variancePeriod: 0, updatedAt: '12/22/2025', updatedBy: 'Patrick' },
  { icms2: '2.03.000.000', item: 'Structure', contractSum: 5000, certifiedPayments: 0, accruedPayments: 0, totalExpenditure: 0, varianceTotal: 0, variancePeriod: 0, updatedAt: '12/22/2025', updatedBy: 'Patrick' },
];

export const MOCK_CHART_DATA = [
  { name: 'Nov 22', monthly: 25000, cumulative: 25000 },
  { name: 'Dec 22', monthly: 38000, cumulative: 63000 },
  { name: 'Jan 23', monthly: 25000, cumulative: 88000 },
  { name: 'Feb 23', monthly: 35000, cumulative: 123000 },
  { name: 'May 23', monthly: 25000, cumulative: 148000 },
  { name: 'Jun 23', monthly: 14000, cumulative: 162000 },
  { name: 'Jul 24', monthly: 0, cumulative: 0 },
];
