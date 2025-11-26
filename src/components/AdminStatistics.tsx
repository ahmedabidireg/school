"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface AdminStats {
  totalStudents: number;
  totalTeachers: number;
  totalParents: number;
  totalClasses: number;
  totalSubjects: number;
  totalLessons: number;
  totalExams: number;
  totalAssignments: number;
  totalAnnouncements: number;
  totalEvents: number;
  totalMessages: number;
  totalStaff: number;
  totalPayments: number;
  totalExpenses: number;
  totalSalaries: number;
  recentStudents: any[];
  recentTeachers: any[];
  recentAnnouncements: any[];
  recentEvents: any[];
  recentPayments: any[];
  recentExpenses: any[];
  attendanceRate: number;
  paymentRate: number;
  examPassRate: number;
  teacherAbsenceRate: number;
}

const AdminStatistics = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading admin statistics
    const loadStats = async () => {
      try {
        // In a real app, this would fetch from your API
        const mockStats: AdminStats = {
          totalStudents: 245,
          totalTeachers: 18,
          totalParents: 198,
          totalClasses: 12,
          totalSubjects: 8,
          totalLessons: 156,
          totalExams: 24,
          totalAssignments: 89,
          totalAnnouncements: 15,
          totalEvents: 8,
          totalMessages: 342,
          totalStaff: 6,
          totalPayments: 12450,
          totalExpenses: 8900,
          totalSalaries: 15600,
          recentStudents: [
            { name: 'Marie Dubois', class: '3ème A', date: '2024-01-15' },
            { name: 'Pierre Martin', class: '2ème B', date: '2024-01-14' },
            { name: 'Sophie Laurent', class: '1ère C', date: '2024-01-13' }
          ],
          recentTeachers: [
            { name: 'Prof. Durand', subject: 'Mathématiques', date: '2024-01-15' },
            { name: 'Prof. Moreau', subject: 'Français', date: '2024-01-14' }
          ],
          recentAnnouncements: [
            { title: 'Réunion parents', date: '2024-01-15' },
            { title: 'Examens trimestriels', date: '2024-01-14' }
          ],
          recentEvents: [
            { title: 'Sortie éducative', date: '2024-01-20' },
            { title: 'Conseil de classe', date: '2024-01-18' }
          ],
          recentPayments: [
            { student: 'Jean Dupont', amount: 150, date: '2024-01-15' },
            { student: 'Marie Martin', amount: 200, date: '2024-01-14' }
          ],
          recentExpenses: [
            { title: 'Matériel scolaire', amount: 450, date: '2024-01-15' },
            { title: 'Maintenance', amount: 320, date: '2024-01-14' }
          ],
          attendanceRate: 94.5,
          paymentRate: 87.2,
          examPassRate: 91.8,
          teacherAbsenceRate: 2.3
        };
        
        setStats(mockStats);
        setLoading(false);
      } catch (error) {
        console.error('Error loading admin statistics:', error);
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!stats) return null;

  const StatCard = ({ title, value, icon, color, trend, subtitle }: {
    title: string;
    value: string | number;
    icon: string;
    color: string;
    trend?: string;
    subtitle?: string;
  }) => (
    <div className="bg-white p-4 lg:p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center`}>
          <Image src={icon} alt={title} width={20} height={20} />
        </div>
        {trend && (
          <span className={`text-xs px-2 py-1 rounded-full ${
            trend.startsWith('+') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {trend}
          </span>
        )}
      </div>
      <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">{value}</h3>
      <p className="text-sm text-gray-600">{title}</p>
      {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
    </div>
  );

  const RecentActivityCard = ({ title, items, icon }: {
    title: string;
    items: any[];
    icon: string;
  }) => (
    <div className="bg-white p-4 lg:p-6 rounded-lg shadow-sm border">
      <div className="flex items-center gap-2 mb-4">
        <Image src={icon} alt={title} width={20} height={20} />
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
            <div>
              <p className="text-sm font-medium text-gray-900">{item.name || item.title || item.student}</p>
              <p className="text-xs text-gray-500">{item.class || item.subject || item.date}</p>
            </div>
            {item.amount && (
              <span className="text-sm font-medium text-green-600">{item.amount}€</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 lg:p-6 rounded-lg">
        <h1 className="text-2xl lg:text-3xl font-bold mb-2">📊 Tableau de Bord Administrateur</h1>
        <p className="text-blue-100">Vue d'ensemble complète du système scolaire</p>
      </div>

      {/* Main Statistics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard
          title="Élèves"
          value={stats.totalStudents}
          icon="/student.png"
          color="bg-blue-100"
          trend="+12%"
          subtitle="Total inscrits"
        />
        <StatCard
          title="Enseignants"
          value={stats.totalTeachers}
          icon="/teacher.png"
          color="bg-green-100"
          trend="+2"
          subtitle="Actifs"
        />
        <StatCard
          title="Classes"
          value={stats.totalClasses}
          icon="/class.png"
          color="bg-purple-100"
          subtitle="Formations"
        />
        <StatCard
          title="Parents"
          value={stats.totalParents}
          icon="/parent.png"
          color="bg-orange-100"
          trend="+5%"
          subtitle="Inscrits"
        />
      </div>

      {/* Academic Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard
          title="Leçons"
          value={stats.totalLessons}
          icon="/lesson.png"
          color="bg-indigo-100"
          subtitle="Programmées"
        />
        <StatCard
          title="Examens"
          value={stats.totalExams}
          icon="/exam.png"
          color="bg-red-100"
          subtitle="Planifiés"
        />
        <StatCard
          title="Devoirs"
          value={stats.totalAssignments}
          icon="/assignment.png"
          color="bg-yellow-100"
          subtitle="Assignés"
        />
        <StatCard
          title="Matières"
          value={stats.totalSubjects}
          icon="/subject.png"
          color="bg-pink-100"
          subtitle="Enseignées"
        />
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard
          title="Taux de Présence"
          value={`${stats.attendanceRate}%`}
          icon="/attendance.png"
          color="bg-emerald-100"
          trend="+2.1%"
          subtitle="Moyenne générale"
        />
        <StatCard
          title="Taux de Réussite"
          value={`${stats.examPassRate}%`}
          icon="/result.png"
          color="bg-green-100"
          trend="+3.2%"
          subtitle="Examens réussis"
        />
        <StatCard
          title="Paiements"
          value={`${stats.paymentRate}%`}
          icon="/finance.png"
          color="bg-blue-100"
          trend="+5.8%"
          subtitle="Taux de recouvrement"
        />
        <StatCard
          title="Absences Enseignants"
          value={`${stats.teacherAbsenceRate}%`}
          icon="/attendance.png"
          color="bg-orange-100"
          trend="-0.5%"
          subtitle="Taux d'absentéisme"
        />
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        <StatCard
          title="Paiements Reçus"
          value={`${stats.totalPayments.toLocaleString()}€`}
          icon="/finance.png"
          color="bg-green-100"
          trend="+8.2%"
          subtitle="Ce mois"
        />
        <StatCard
          title="Dépenses"
          value={`${stats.totalExpenses.toLocaleString()}€`}
          icon="/finance.png"
          color="bg-red-100"
          trend="+2.1%"
          subtitle="Ce mois"
        />
        <StatCard
          title="Salaires"
          value={`${stats.totalSalaries.toLocaleString()}€`}
          icon="/finance.png"
          color="bg-blue-100"
          subtitle="Mensuel"
        />
      </div>

      {/* Communication & Events */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        <StatCard
          title="Messages"
          value={stats.totalMessages}
          icon="/message.png"
          color="bg-purple-100"
          trend="+15%"
          subtitle="Échangés"
        />
        <StatCard
          title="Annonces"
          value={stats.totalAnnouncements}
          icon="/announcement.png"
          color="bg-yellow-100"
          subtitle="Publiées"
        />
        <StatCard
          title="Événements"
          value={stats.totalEvents}
          icon="/calendar.png"
          color="bg-pink-100"
          subtitle="Programmés"
        />
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
        <RecentActivityCard
          title="Nouveaux Élèves"
          items={stats.recentStudents}
          icon="/student.png"
        />
        <RecentActivityCard
          title="Nouveaux Enseignants"
          items={stats.recentTeachers}
          icon="/teacher.png"
        />
        <RecentActivityCard
          title="Paiements Récents"
          items={stats.recentPayments}
          icon="/finance.png"
        />
        <RecentActivityCard
          title="Dépenses Récentes"
          items={stats.recentExpenses}
          icon="/finance.png"
        />
        <RecentActivityCard
          title="Annonces Récentes"
          items={stats.recentAnnouncements}
          icon="/announcement.png"
        />
        <RecentActivityCard
          title="Événements à Venir"
          items={stats.recentEvents}
          icon="/calendar.png"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-4 lg:p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">⚡ Actions Rapides</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="flex flex-col items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            <Image src="/student.png" alt="Ajouter Élève" width={24} height={24} />
            <span className="text-sm font-medium mt-2">Ajouter Élève</span>
          </button>
          <button className="flex flex-col items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
            <Image src="/teacher.png" alt="Ajouter Enseignant" width={24} height={24} />
            <span className="text-sm font-medium mt-2">Ajouter Enseignant</span>
          </button>
          <button className="flex flex-col items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
            <Image src="/announcement.png" alt="Nouvelle Annonce" width={24} height={24} />
            <span className="text-sm font-medium mt-2">Nouvelle Annonce</span>
          </button>
          <button className="flex flex-col items-center p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
            <Image src="/finance.png" alt="Rapport Financier" width={24} height={24} />
            <span className="text-sm font-medium mt-2">Rapport Financier</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminStatistics;
