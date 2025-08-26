type ID = string

// Простая in-memory БД для демо
const db = {
  users: [{ id: 'u1', email: 'demo@example.com', full_name: 'Demo User', status: 'active', internal_role: 'user' }],
  projects: [{ id: 'p1', title: 'Demo Project', description: 'Пример проекта', manager_id: 'u1', status: 'active', priority: 'medium' }],
  tasks: [{ id: 't1', title: 'Demo Task', project_id: 'p1', status: 'todo', priority: 'medium' }],
  notifications: [] as any[]
}

function id(prefix: string): ID { return `${prefix}_${Math.random().toString(36).slice(2,8)}` }

export const User = {
  async me() { return db.users[0] },
  async list() { return db.users },
  async updateMyUserData(data: any) { Object.assign(db.users[0], data); return db.users[0] },
  async logout() { return true }
}

export const Project = {
  async list() { return db.projects },
  async get(pid: ID) { return db.projects.find(p => p.id === pid) },
  async create(data: any) { const p = { id: id('p'), ...data }; db.projects.unshift(p); return p },
  async update(pid: ID, data: any) { const p = await this.get(pid); if (p) Object.assign(p, data); return p }
}

export const Task = {
  async list() { return db.tasks },
  async filter(q: any) { return db.tasks.filter(t => !q.project_id || t.project_id === q.project_id) },
  async create(data: any) { const t = { id: id('t'), status: 'todo', priority: 'medium', ...data }; db.tasks.unshift(t); return t },
  async update(tid: ID, data: any) { const t = db.tasks.find(t => t.id === tid); if (t) Object.assign(t, data); return t }
}

export const Notification = {
  async filter(q: any) { return db.notifications.filter(n => n.user_id === q.user_id) },
  async update(id: ID, data: any) { const n = db.notifications.find(n => n.id === id); if (n) Object.assign(n, data); return n },
  async create(data: any) { const n = { id: id('n'), is_read: false, ...data }; db.notifications.unshift(n); return n }
}

export const ActivityLog = {
  async filter() { return [] as any[] },
  async create() { return true }
}

export const ProjectMember = {
  async filter(_: any) { return [] as any[] },
  async create(_: any) { return true }
}

export const ProjectInvitation = { async filter() { return [] }, async create() { return true } }
export const UserProfile = { async filter() { return [] }, async create(_: any) { return true }, async update() { return true } }
export const Document = { async list() { return [] }, async create() { return true }, async update() { return true }, async delete() { return true } }
export const Competitor = { async list() { return [] }, async create() { return true } }
export const Post = { async list() { return [] }, async create() { return true } }
export const Survey = { async create() { return true } }
export const SurveyQuestion = { async create() { return true } }
export const SurveyParticipant = { async create() { return true } }

export default {
  User,
  Notification,
  Project,
  Task,
  ActivityLog,
  ProjectMember,
  ProjectInvitation,
  UserProfile,
  Document,
  Competitor,
  Post,
  Survey,
  SurveyQuestion,
  SurveyParticipant
}


