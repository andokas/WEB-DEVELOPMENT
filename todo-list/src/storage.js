import { Todo } from './models/Todo';
import { Project } from './models/Project';

const STORAGE_KEY = 'todoAppData';

// Storage module for persisting data to localStorage
const storage = {
  // Save all app data to localStorage
  saveData(projects, currentProjectId) {
    try {
      const data = {
        projects: projects,
        currentProjectId: currentProjectId,
        lastUpdated: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  },

  // Load all app data from localStorage
  loadData() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      
      // Return null if no data exists
      if (!data) {
        return null;
      }

      const parsed = JSON.parse(data);
      
      // Reconstruct projects with their methods
      const projects = parsed.projects.map(projectData => {
        const project = Project.fromJSON(projectData);
        
        // Reconstruct todos with their methods
        project.todos = projectData.todos.map(todoData => {
          return Todo.fromJSON(todoData);
        });
        
        return project;
      });

      return {
        projects: projects,
        currentProjectId: parsed.currentProjectId
      };
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return null;
    }
  },

  // Clear all data from localStorage
  clearData() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  },

  // Check if data exists in localStorage
  hasData() {
    return localStorage.getItem(STORAGE_KEY) !== null;
  }
};

export default storage;
