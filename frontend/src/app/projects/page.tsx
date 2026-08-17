'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { ProjectsView } from '@/components/projects/ProjectsView';
import { SearchModal } from '@/components/common/SearchModal';
import { api, Project, Task } from '@/lib/api';

const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Design Homepage',
    description: 'Main homepage design system and layout updates',
    priority: 'High',
    leadName: 'Dexter',
    dueDate: '12 Sep 2026',
    status: 'Active',
  },
  {
    id: 'p2',
    name: 'Develop Login Feature',
    description: 'Guest and OAuth login integration',
    priority: 'Low',
    leadName: 'CN',
    dueDate: '15 Sep 2026',
    status: 'Active',
  },
  {
    id: 'p3',
    name: 'Test Payment Gateway',
    description: 'Stripe and PayPal webhook integration testing',
    priority: 'Medium',
    leadName: 'Admin',
    dueDate: '18 Sep 2026',
    status: 'Active',
  },
];

export default function ProjectsPage() {
  const [mounted, setMounted] = useState(false);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const fetchProjects = async () => {
      try {
        const res = await api.getProjects();
        if (res && res.length > 0) {
          setProjects(res);
        }
        const resTasks = await api.getTasks();
        if (resTasks) {
          setTasks(resTasks);
        }
      } catch {
        // Fallback
      }
    };
    fetchProjects();
  }, []);

  if (!mounted) return null;

  const handleAddProject = async () => {
    const name = prompt('Enter new project name:');
    if (!name) return;

    const newProjData: Partial<Project> = {
      name,
      priority: 'Medium',
      leadName: 'Dexter',
      dueDate: '18 Sep 2026',
      status: 'Active',
    };

    try {
      const created = await api.createProject(newProjData);
      setProjects((prev) => [...prev, created]);
    } catch {
      const localProj: Project = {
        id: String(Date.now()),
        name,
        priority: 'Medium',
        leadName: 'Dexter',
        dueDate: '18 Sep 2026',
        status: 'Active',
      };
      setProjects((prev) => [...prev, localProj]);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg-main)]">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <Header
          title="Projects"
          onOpenSearch={() => setIsSearchOpen(true)}
          onAddProject={handleAddProject}
        />

        <div className="flex-1 overflow-y-auto">
          <ProjectsView projects={projects} onAddProject={handleAddProject} />
        </div>
      </main>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        tasks={tasks}
        projects={projects}
        onSelectTask={() => {}}
      />
    </div>
  );
}
