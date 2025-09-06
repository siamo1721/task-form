import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/project',
  headers: { 'Content-Type': 'application/json' },
});
export default {
  getAllProjects: () => api.get(''),
  createProject: (name: string) => api.post('', { name: name }),
};
