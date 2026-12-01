import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import SidebarLayout from './components/SidebarLayout';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import AssistantPage from './pages/AssistantPage';
import CoursesPage from './pages/CoursesPage';
import PracticePage from './pages/PracticePage';
import ProjectsPage from './pages/ProjectsPage';
import CareerPage from './pages/CareerPage';
import AchievementsPage from './pages/AchievementsPage';
import ProfilePage from './pages/ProfilePage';

function PageRouter() {
  const { currentPage } = useApp();

  switch (currentPage) {
    case 'home':
      return <HomePage />;
    case 'dashboard':
      return <DashboardPage />;
    case 'assistant':
      return <AssistantPage />;
    case 'courses':
      return <CoursesPage />;
    case 'practice':
      return <PracticePage />;
    case 'projects':
      return <ProjectsPage />;
    case 'career':
      return <CareerPage />;
    case 'achievements':
      return <AchievementsPage />;
    case 'profile':
      return <ProfilePage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <SidebarLayout>
        <PageRouter />
      </SidebarLayout>
    </AppProvider>
  );
}
