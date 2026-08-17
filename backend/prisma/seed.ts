import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Clean existing
  await prisma.taskActivity.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.taskMember.deleteMany();
  await prisma.taskLabel.deleteMany();
  await prisma.subtask.deleteMany();
  await prisma.task.deleteMany();
  await prisma.project.deleteMany();
  await prisma.workspace.deleteMany();
  await prisma.user.deleteMany();

  // Create User
  const user = await prisma.user.create({
    data: {
      email: 'dexter@gmail.com',
      name: 'Dexter',
      title: 'Designer',
      username: 'Dexuser',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter',
      role: 'Admin',
    },
  });

  // Create Workspace
  const workspace = await prisma.workspace.create({
    data: {
      name: "Dexter's Workspace",
      slug: 'dexter-workspace',
      description: 'Primary workspace for Dexter and team',
      ownerId: user.id,
    },
  });

  // Create Projects
  const proj1 = await prisma.project.create({
    data: {
      name: 'Design Homepage',
      description: 'Main homepage design system and layout updates',
      priority: 'High',
      leadName: 'Dexter',
      dueDate: '12 Sep 2026',
      status: 'Active',
      workspaceId: workspace.id,
    },
  });

  const proj2 = await prisma.project.create({
    data: {
      name: 'Develop Login Feature',
      description: 'Guest and OAuth login integration',
      priority: 'Low',
      leadName: 'CN',
      dueDate: '15 Sep 2026',
      status: 'Active',
      workspaceId: workspace.id,
    },
  });

  const proj3 = await prisma.project.create({
    data: {
      name: 'Test Payment Gateway',
      description: 'Stripe and PayPal webhook integration testing',
      priority: 'Medium',
      leadName: 'Admin',
      dueDate: '18 Sep 2026',
      status: 'Active',
      workspaceId: workspace.id,
    },
  });

  // Tasks
  const task1 = await prisma.task.create({
    data: {
      title: 'Write API Documentation',
      description: 'Create clear and detailed API documentation to guide developers in using the inventory and sales metrics features effectively.',
      priority: 'High',
      status: 'To Do',
      dueDate: '29 Jul',
      reporterName: 'Designer',
      order: 1,
      projectId: proj1.id,
      workspaceId: workspace.id,
      labels: {
        create: [
          { labelName: 'Research' },
          { labelName: 'Design' },
          { labelName: 'Development' },
          { labelName: 'Testing' },
          { labelName: 'Deployment' },
        ],
      },
      members: {
        create: [
          { memberName: 'Admin', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' },
        ],
      },
      subtasks: {
        create: [
          { title: 'Subtask 1', priority: 'High', dueDate: '12 Sep 2026', status: 'To Do', assignee: 'Dexter' },
          { title: 'Subtask 2', priority: 'Low', dueDate: '15 Sep 2026', status: 'Doing', assignee: 'CN' },
          { title: 'Subtask 3', priority: 'Medium', dueDate: '18 Sep 2026', status: 'Completed', assignee: 'Admin' },
        ],
      },
      comments: {
        create: [
          { content: 'dsds', userName: 'Ankit Dutta', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ankit' },
        ],
      },
      activities: {
        create: [
          { user: 'You', action: 'changed priority from No priority to Urgent', details: 'Priority updated' },
          { user: 'You', action: 'posted an update', details: 'Aug 2026' },
        ],
      },
    },
  });

  await prisma.task.create({
    data: {
      title: 'Implement Search Function',
      description: 'Add fuzzy search across tasks and projects with keyboard shortcuts',
      priority: 'Medium',
      status: 'To Do',
      dueDate: '29 Jul',
      reporterName: 'Admin',
      order: 2,
      projectId: proj1.id,
      workspaceId: workspace.id,
      labels: {
        create: [{ labelName: 'Deployment' }],
      },
      members: {
        create: [{ memberName: 'Admin', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' }],
      },
    },
  });

  await prisma.task.create({
    data: {
      title: 'Deploy to Production',
      description: 'Setup production environment and CI/CD pipelines',
      priority: 'High',
      status: 'To Do',
      dueDate: '29 Jul',
      reporterName: 'Admin',
      order: 3,
      projectId: proj2.id,
      workspaceId: workspace.id,
      labels: {
        create: [{ labelName: 'Deployment' }],
      },
      members: {
        create: [{ memberName: 'Admin', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' }],
      },
    },
  });

  await prisma.task.create({
    data: {
      title: 'Code Review Completed',
      description: 'Review backend REST API pull requests',
      priority: 'High',
      status: 'Doing',
      dueDate: '29 Jul',
      reporterName: 'Admin',
      order: 1,
      projectId: proj2.id,
      workspaceId: workspace.id,
      labels: {
        create: [{ labelName: 'Deployment' }],
      },
      members: {
        create: [{ memberName: 'Admin', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' }],
      },
    },
  });

  await prisma.task.create({
    data: {
      title: 'Design Mockups Finalized',
      description: 'Finalize Figma design tokens and component specs',
      priority: 'Medium',
      status: 'Doing',
      dueDate: '29 Jul',
      reporterName: 'Admin',
      order: 2,
      projectId: proj1.id,
      workspaceId: workspace.id,
      labels: {
        create: [{ labelName: 'Deployment' }],
      },
      members: {
        create: [{ memberName: 'Admin', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' }],
      },
    },
  });

  await prisma.task.create({
    data: {
      title: 'Feature Testing Passed',
      description: 'E2E automated testing suites passed',
      priority: 'High',
      status: 'Completed',
      dueDate: '30 Jul',
      reporterName: 'QA Team',
      order: 1,
      projectId: proj3.id,
      workspaceId: workspace.id,
      labels: {
        create: [{ labelName: 'Testing' }, { labelName: 'Passed' }],
      },
      members: {
        create: [{ memberName: 'QA Team', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=QA' }],
      },
    },
  });

  await prisma.task.create({
    data: {
      title: 'UI Design Updated',
      description: 'Theme switcher and color mode popover updated',
      priority: 'Medium',
      status: 'Completed',
      dueDate: '31 Jul',
      reporterName: 'Designer',
      order: 2,
      projectId: proj1.id,
      workspaceId: workspace.id,
      labels: {
        create: [{ labelName: 'Design' }, { labelName: 'Updated' }],
      },
      members: {
        create: [{ memberName: 'Designer', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter' }],
      },
    },
  });

  await prisma.task.create({
    data: {
      title: 'Security Audit Scheduled',
      description: 'Schedule third party penetration test and audit',
      priority: 'Urgent',
      status: 'Completed',
      dueDate: '01 Aug',
      reporterName: 'Security',
      order: 3,
      projectId: proj3.id,
      workspaceId: workspace.id,
      labels: {
        create: [{ labelName: 'Audit' }, { labelName: 'Scheduled' }],
      },
      members: {
        create: [{ memberName: 'Security', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Security' }],
      },
    },
  });

  await prisma.task.create({
    data: {
      title: 'UI Review & Feedback',
      description: 'Gather stakeholder feedback on UI responsiveness',
      priority: 'Low',
      status: 'On Hold',
      dueDate: '05 Aug',
      reporterName: 'Designer',
      order: 1,
      workspaceId: workspace.id,
      labels: {
        create: [{ labelName: 'Review' }],
      },
      members: {
        create: [{ memberName: 'Design Team', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Design' }],
      },
    },
  });

  await prisma.task.create({
    data: {
      title: 'Backend Integration',
      description: 'Connect Next.js app to NestJS backend REST APIs',
      priority: 'Medium',
      status: 'On Hold',
      dueDate: '10 Aug',
      reporterName: 'Dev Team',
      order: 2,
      workspaceId: workspace.id,
      labels: {
        create: [{ labelName: 'Development' }],
      },
      members: {
        create: [{ memberName: 'Dev Team', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dev' }],
      },
    },
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
