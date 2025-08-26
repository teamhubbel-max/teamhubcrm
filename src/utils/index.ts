export function createPageUrl(name: string): string {
  const map: Record<string, string> = {
    Dashboard: '/dashboard',
    Projects: '/projects',
    projects: '/projects',
    ProjectDetail: '/project-detail',
    'project-detail': '/project-detail',
    Tasks: '/tasks',
    Documents: '/documents',
    Analytics: '/analytics',
    Marketing: '/marketing',
    Profile: '/profile',
    Team: '/team'
  };
  if (name.startsWith('project-detail')) return `/project-detail?${name.split('?')[1] || ''}`;
  return map[name] || name;
}


