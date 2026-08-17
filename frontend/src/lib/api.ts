const API_BASE = 'http://localhost:4000/api';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  title?: string;
  username?: string;
  avatar?: string;
  role?: string;
}

export interface Subtask {
  id: string;
  title: string;
  priority: string;
  dueDate?: string;
  status: string;
  assignee?: string;
}

export interface Comment {
  id: string;
  content: string;
  userName: string;
  userAvatar?: string;
  createdAt: string;
}

export interface Activity {
  id: string;
  user: string;
  action: string;
  details?: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: string;
  status: string;
  dueDate?: string;
  reporterName?: string;
  projectId?: string;
  labels?: { id: string; labelName: string }[];
  members?: { id: string; memberName: string; memberAvatar?: string }[];
  subtasks?: Subtask[];
  comments?: Comment[];
  activities?: Activity[];
  project?: { id: string; name: string };
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  priority: string;
  leadName?: string;
  dueDate?: string;
  status: string;
  _count?: { tasks: number };
}

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    });
    if (!res.ok) {
      throw new Error(`API error: ${res.statusText}`);
    }
    return await res.json();
  } catch (err) {
    console.warn(`Fetch to ${endpoint} failed, API might be offline.`, err);
    throw err;
  }
}

export const api = {
  // Auth
  guestLogin: async () => {
    return request<{ accessToken: string; user: UserProfile }>('/auth/guest', {
      method: 'POST',
    });
  },
  getMe: async () => {
    return request<{ accessToken: string; user: UserProfile }>('/auth/me');
  },

  // Users
  getProfile: async () => {
    return request<UserProfile>('/users/profile');
  },
  updateProfile: async (data: Partial<UserProfile>) => {
    return request<UserProfile>('/users/profile', {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },

  // Projects
  getProjects: async () => {
    return request<Project[]>('/projects');
  },
  createProject: async (data: Partial<Project>) => {
    return request<Project>('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  updateProject: async (id: string, data: Partial<Project>) => {
    return request<Project>(`/projects/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },
  deleteProject: async (id: string) => {
    return request<void>(`/projects/${id}`, {
      method: 'DELETE',
    });
  },

  // Tasks
  getTasks: async (projectId?: string, search?: string) => {
    let query = '';
    const params = new URLSearchParams();
    if (projectId) params.append('projectId', projectId);
    if (search) params.append('search', search);
    if (params.toString()) query = `?${params.toString()}`;
    return request<Task[]>(`/tasks${query}`);
  },
  getTask: async (id: string) => {
    return request<Task>(`/tasks/${id}`);
  },
  createTask: async (data: Partial<Task>) => {
    return request<Task>('/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  updateTask: async (id: string, data: Partial<Task>) => {
    return request<Task>(`/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },
  deleteTask: async (id: string) => {
    return request<void>(`/tasks/${id}`, {
      method: 'DELETE',
    });
  },

  // Subtasks
  createSubtask: async (taskId: string, data: Partial<Subtask>) => {
    return request<Subtask>(`/tasks/${taskId}/subtasks`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  updateSubtask: async (subtaskId: string, data: Partial<Subtask>) => {
    return request<Subtask>(`/tasks/subtasks/${subtaskId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },
  deleteSubtask: async (subtaskId: string) => {
    return request<void>(`/tasks/subtasks/${subtaskId}`, {
      method: 'DELETE',
    });
  },

  // Comments
  addComment: async (taskId: string, content: string, userName?: string) => {
    return request<Comment>(`/tasks/${taskId}/comments`, {
      method: 'POST',
      body: JSON.stringify({ content, userName }),
    });
  },
};
