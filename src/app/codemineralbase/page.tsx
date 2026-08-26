import type { Metadata } from 'next';
import AdminDashboardClient from '@/components/views/AdminDashboardClient';

export const metadata: Metadata = {
  title: 'Studio Admin Dashboard | Code Minerals',
  description: 'Code Minerals Studio Management System - Inquiries & Blog Publishing Console.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminDashboardPage() {
  return <AdminDashboardClient />;
}
