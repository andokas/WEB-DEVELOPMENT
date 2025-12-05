import { Project } from './models/Project';
import { Todo } from './models/Todo';

// Application logic - manages all projects and todos
class TodoApp {
  constructor() {
    this.projects = [];
    this.currentProjectId = null;
  }

  // Project management
  createProject(name) {
    const project = new Project(name);
    this.projects.push(project);
    
    // Set as current if it's the first project
    if (this.projects.length === 1) {
      this.currentProjectId = project.id;
    }
    
    return project;
  }

  deleteProject(projectId) {
    // Don't delete if it's the last project
    if (this.projects.length <= 1) {
      return false;
    }
    
    const index = this.projects.findIndex(p => p.id === projectId);
    if (index !== -1) {
      this.projects.splice(index, 1);
      
      // If we deleted the current project, switch to the first one
      if (this.currentProjectId === projectId) {
        this.currentProjectId = this.projects[0].id;
      }
      return true;
    }
    return false;
  }

  getProject(projectId) {
    return this.projects.find(p => p.id === projectId);
  }

  getCurrentProject() {
    return this.getProject(this.currentProjectId);
  }

  setCurrentProject(projectId) {
    this.currentProjectId = projectId;
  }

  getAllProjects() {
    return this.projects;
  }

  // Todo management
  createTodo(title, description, dueDate, priority, notes = '', checklist = []) {
    const currentProject = this.getCurrentProject();
    if (!currentProject) {
      return null;
    }

    const todo = new Todo(title, description, dueDate, priority, notes, checklist);
    currentProject.addTodo(todo);
    return todo;
  }

  deleteTodo(todoId) {
    const currentProject = this.getCurrentProject();
    if (currentProject) {
      currentProject.removeTodo(todoId);
      return true;
    }
    return false;
  }

  getTodo(todoId) {
    const currentProject = this.getCurrentProject();
    return currentProject ? currentProject.getTodo(todoId) : null;
  }

  updateTodo(todoId, updates) {
    const todo = this.getTodo(todoId);
    if (!todo) return false;

    if (updates.title !== undefined) todo.updateTitle(updates.title);
    if (updates.description !== undefined) todo.updateDescription(updates.description);
    if (updates.dueDate !== undefined) todo.updateDueDate(updates.dueDate);
    if (updates.priority !== undefined) todo.updatePriority(updates.priority);
    if (updates.notes !== undefined) todo.updateNotes(updates.notes);
    if (updates.checklist !== undefined) todo.updateChecklist(updates.checklist);

    return true;
  }

  toggleTodoComplete(todoId) {
    const todo = this.getTodo(todoId);
    if (todo) {
      todo.toggleComplete();
      return true;
    }
    return false;
  }

  getCurrentTodos() {
    const currentProject = this.getCurrentProject();
    return currentProject ? currentProject.todos : [];
  }

  // Initialize with default project if empty
  initialize() {
    if (this.projects.length === 0) {
      const defaultProject = this.createProject('Default Project');
      this.currentProjectId = defaultProject.id;
    }
  }
}

// Create singleton instance
const todoApp = new TodoApp();

export default todoApp;
