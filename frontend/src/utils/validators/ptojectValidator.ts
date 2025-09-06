export function validateProject(project: string):boolean {
  return !!(project && project.trim() !== '');
}
