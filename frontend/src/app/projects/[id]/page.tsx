'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { TaskBoardView } from '@/components/tasks/TaskBoardView';
import { TaskListView } from '@/components/tasks/TaskListView';
import { TaskDetailModal } from '@/components/tasks/TaskDetailModal';
import { SearchModal } from '@/components/common/SearchModal';
import { api, Task, Project } from '@/lib/api';

export default function ProjectDetailsPage() {
  const params = useParams();
  const projectId = params.id as string;

  const [mounted, setMounted] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeView, setActiveView] = useState<'board' | 'list'>('list');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [visibleFields, setVisibleFields] = useState<Record<string, boolean>>({
    Priority: true,
    Members: true,
    DueDate: true,
    Labels: true,
  });

  useEffect(() => {
    setMounted(true);
    const loadProjectAndTasks = async () => {
      try {
        const proj = await api.getProjects();
        const found = proj.find((p) => p.id === projectId);
        if (found) {
          setProject(found);
        } else {
          setProject({
            id: projectId,
            name: 'Design Homepage',
            priority: 'High',
            leadName: 'Dexter',
            dueDate: '12 Sep 2026',
            status: 'Active',
          });
        }

        const resTasks = await api.getTasks(projectId);
        if (resTasks && resTasks.length > 0) {
          setTasks(resTasks);
        } else {
          setTasks([
            {
              id: 'p-t1',
              title: 'Design Homepage',
              priority: 'High',
              status: 'To Do',
              dueDate: '12 Sep 2026',
              members: [{ id: 'm1', memberName: 'Dexter', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter' }],
            },
            {
              id: 'p-t2',
              title: 'Develop Login Feature',
              priority: 'Low',
              status: 'To Do',
              dueDate: '15 Sep 2026',
              members: [{ id: 'm2', memberName: 'CN' }],
            },
            {
              id: 'p-t3',
              title: 'Test Payment Gateway',
              priority: 'Medium',
              status: 'To Do',
              dueDate: '18 Sep 2026',
            },
            {
              id: 'p-t4',
              title: 'Design Homepage',
              priority: 'High',
              status: 'Doing',
              dueDate: '12 Sep 2026',
              members: [{ id: 'm1', memberName: 'Dexter', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter' }],
            },
            {
              id: 'p-t5',
              title: 'Develop Login Feature',
              priority: 'Low',
              status: 'Doing',
              dueDate: '15 Sep 2026',
              members: [{ id: 'm2', memberName: 'CN' }],
            },
            {
              id: 'p-t6',
              title: 'Test Payment Gateway',
              priority: 'Medium',
              status: 'Doing',
              dueDate: '18 Sep 2026',
            },
            {
              id: 'p-t7',
              title: 'Design Homepage',
              priority: 'High',
              status: 'Completed',
              dueDate: '12 Sep 2026',
              members: [{ id: 'm1', memberName: 'Dexter', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter' }],
            },
            {
              id: 'p-t8',
              title: 'Develop Login Feature',
              priority: 'Low',
              status: 'Completed',
              dueDate: '15 Sep 2026',
              members: [{ id: 'm2', memberName: 'CN' }],
            },
            {
              id: 'p-t9',
              title: 'Test Payment Gateway',
              priority: 'Medium',
              status: 'Completed',
              dueDate: '18 Sep 2026',
            },
          ]);
        }
      } catch {
        // Fallback
      }
    };
    loadProjectAndTasks();
  }, [projectId]);

  if (!mounted) return null;

  const handleUpdateStatus = (taskId: string, newStatus: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  const handleAddNewTask = (status: string) => {
    const title = prompt('Enter task title:');
    if (!title) return;
    const newTask: Task = {
      id: String(Date.now()),
      title,
      status,
      priority: 'Medium',
      dueDate: '18 Sep 2026',
      projectId,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg-main)]">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <Header
          title={project?.name || 'Project Details'}
          breadcrumbs={[
            { name: 'Projects', href: '/projects' },
            { name: project?.name || 'Details' },
          ]}
          onOpenSearch={() => setIsSearchOpen(true)}
          onAddTask={() => handleAddNewTask('To Do')}
          activeView={activeView}
          onToggleView={(view) => setActiveView(view)}
          visibleFields={visibleFields}
          onToggleField={(k) => setVisibleFields((prev) => ({ ...prev, [k]: !prev[k] }))}
        />

        <div className="flex-1 overflow-y-auto">
          {activeView === 'board' ? (
            <TaskBoardView
              tasks={tasks}
              onSelectTask={(t) => setSelectedTask(t)}
              onUpdateStatus={handleUpdateStatus}
              onAddNewTask={handleAddNewTask}
              visibleFields={visibleFields}
            />
          ) : (
            <TaskListView
              tasks={tasks}
              onSelectTask={(t) => setSelectedTask(t)}
              onAddNewTask={handleAddNewTask}
              visibleFields={visibleFields}
            />
          )}
        </div>
      </main>

      <TaskDetailModal
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onUpdateTask={(updated) => {
          setTasks((prev) =>
            prev.map((t) => (t.id === updated.id ? { ...t, ...updated } : t))
          );
        }}
        onAddSubtask={(taskId, subTitle) => {
          const sub: any = {
            id: String(Date.now()),
            title: subTitle,
            priority: 'Medium',
            dueDate: '18 Sep 2026',
            status: 'To Do',
          };
          setTasks((prev) =>
            prev.map((t) =>
              t.id === taskId ? { ...t, subtasks: [...(t.subtasks || []), sub] } : t
            )
          );
        }}
        onAddComment={(taskId, content) => {
          const c: any = {
            id: String(Date.now()),
            content,
            userName: 'Dexter',
            userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter',
            createdAt: 'just now',
          };
          setTasks((prev) =>
            prev.map((t) =>
              t.id === taskId ? { ...t, comments: [c, ...(t.comments || [])] } : t
            )
          );
        }}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        tasks={tasks}
        projects={project ? [project] : []}
        onSelectTask={(t) => setSelectedTask(t)}
      />
    </div>
  );
}
