import { format, formatDistanceToNow, isPast, isToday, isTomorrow } from 'date-fns';
import todoApp from './todoApp';
import storage from './storage';

// DOM Controller - handles all UI rendering and user interactions
class DOMController {
  constructor() {
    this.currentEditingTodoId = null;
    this.todoModal = null;
    this.projectModal = null;
    this.todoForm = null;
    this.projectForm = null;
  }

  // Initialize all event listeners
  init() {
    this.cacheDOM();
    this.bindEvents();
    this.render();
  }

  cacheDOM() {
    // Modals
    this.todoModal = document.getElementById('todo-modal');
    this.projectModal = document.getElementById('project-modal');
    
    // Forms
    this.todoForm = document.getElementById('todo-form');
    this.projectForm = document.getElementById('project-form');
    
    // Buttons
    this.addTodoBtn = document.getElementById('add-todo-btn');
    this.addProjectBtn = document.getElementById('add-project-btn');
    
    // Containers
    this.projectsList = document.getElementById('projects-list');
    this.todosContainer = document.getElementById('todos-container');
    this.currentProjectName = document.getElementById('current-project-name');
    this.checklistContainer = document.getElementById('checklist-container');
  }

  bindEvents() {
    // Todo modal events
    this.addTodoBtn.addEventListener('click', () => this.openTodoModal());
    document.querySelector('#todo-modal .close').addEventListener('click', () => this.closeTodoModal());
    document.getElementById('cancel-btn').addEventListener('click', () => this.closeTodoModal());
    this.todoForm.addEventListener('submit', (e) => this.handleTodoSubmit(e));
    
    // Project modal events
    this.addProjectBtn.addEventListener('click', () => this.openProjectModal());
    document.querySelector('#project-modal .close').addEventListener('click', () => this.closeProjectModal());
    document.getElementById('cancel-project-btn').addEventListener('click', () => this.closeProjectModal());
    this.projectForm.addEventListener('submit', (e) => this.handleProjectSubmit(e));
    
    // Checklist button
    document.getElementById('add-checklist-item').addEventListener('click', () => this.addChecklistInput());
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
      if (e.target === this.todoModal) this.closeTodoModal();
      if (e.target === this.projectModal) this.closeProjectModal();
    });
  }

  // Render entire UI
  render() {
    this.renderProjects();
    this.renderTodos();
    this.updateProjectName();
  }

  // Render projects list
  renderProjects() {
    const projects = todoApp.getAllProjects();
    const currentProjectId = todoApp.currentProjectId;
    
    this.projectsList.innerHTML = projects.map(project => `
      <li class="project-item ${project.id === currentProjectId ? 'active' : ''}" data-project-id="${project.id}">
        <span class="project-name">${this.escapeHtml(project.name)}</span>
        <span class="project-count">${project.todos.length}</span>
        ${projects.length > 1 ? `<button class="delete-project-btn" data-project-id="${project.id}" title="Delete Project">×</button>` : ''}
      </li>
    `).join('');
    
    // Add click events to projects
    document.querySelectorAll('.project-item').forEach(item => {
      item.addEventListener('click', (e) => {
        if (!e.target.classList.contains('delete-project-btn')) {
          this.switchProject(item.dataset.projectId);
        }
      });
    });
    
    // Add delete events
    document.querySelectorAll('.delete-project-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.deleteProject(btn.dataset.projectId);
      });
    });
  }

  // Render todos for current project
  renderTodos() {
    const todos = todoApp.getCurrentTodos();
    
    if (todos.length === 0) {
      this.todosContainer.innerHTML = `
        <div class="empty-state">
          <p>No todos yet. Create one to get started!</p>
        </div>
      `;
      return;
    }
    
    this.todosContainer.innerHTML = todos.map(todo => this.createTodoCard(todo)).join('');
    
    // Add event listeners
    this.bindTodoEvents();
  }

  createTodoCard(todo) {
    const dueDateObj = new Date(todo.dueDate);
    const isOverdue = isPast(dueDateObj) && !isToday(dueDateObj) && !todo.completed;
    const dueDateClass = isOverdue ? 'overdue' : '';
    
    let dueDateText = format(dueDateObj, 'MMM d, yyyy');
    if (isToday(dueDateObj)) dueDateText = 'Today';
    else if (isTomorrow(dueDateObj)) dueDateText = 'Tomorrow';
    
    const completedClass = todo.completed ? 'completed' : '';
    const priorityClass = `priority-${todo.priority}`;
    
    const checklistProgress = todo.checklist.length > 0 
      ? `<div class="checklist-progress">
           <span>✓ ${todo.checklist.filter(item => item.completed).length}/${todo.checklist.length}</span>
         </div>`
      : '';
    
    return `
      <div class="todo-card ${completedClass} ${priorityClass}" data-todo-id="${todo.id}">
        <div class="todo-main">
          <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} data-todo-id="${todo.id}">
          <div class="todo-content">
            <h3 class="todo-title">${this.escapeHtml(todo.title)}</h3>
            <p class="todo-description">${this.escapeHtml(todo.description)}</p>
            <div class="todo-meta">
              <span class="todo-due ${dueDateClass}">📅 ${dueDateText}</span>
              <span class="todo-priority">
                ${this.getPriorityIcon(todo.priority)} ${todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
              </span>
            </div>
            ${checklistProgress}
          </div>
        </div>
        <div class="todo-actions">
          <button class="btn-icon expand-btn" data-todo-id="${todo.id}" title="View Details">
            <span class="expand-icon">▼</span>
          </button>
          <button class="btn-icon edit-btn" data-todo-id="${todo.id}" title="Edit">✎</button>
          <button class="btn-icon delete-btn" data-todo-id="${todo.id}" title="Delete">🗑</button>
        </div>
        <div class="todo-details" data-todo-id="${todo.id}" style="display: none;">
          ${todo.notes ? `<div class="todo-notes"><strong>Notes:</strong><p>${this.escapeHtml(todo.notes)}</p></div>` : ''}
          ${todo.checklist.length > 0 ? `
            <div class="todo-checklist">
              <strong>Checklist:</strong>
              <ul>
                ${todo.checklist.map((item, index) => `
                  <li class="${item.completed ? 'completed' : ''}">
                    <input type="checkbox" class="checklist-item-checkbox" 
                           data-todo-id="${todo.id}" 
                           data-item-index="${index}" 
                           ${item.completed ? 'checked' : ''}>
                    <span>${this.escapeHtml(item.text)}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}
          <div class="todo-timestamps">
            <small>Created ${formatDistanceToNow(new Date(todo.createdAt), { addSuffix: true })}</small>
          </div>
        </div>
      </div>
    `;
  }

  bindTodoEvents() {
    // Checkbox events
    document.querySelectorAll('.todo-checkbox').forEach(checkbox => {
      checkbox.addEventListener('change', (e) => {
        e.stopPropagation();
        this.toggleTodoComplete(checkbox.dataset.todoId);
      });
    });
    
    // Expand/collapse events
    document.querySelectorAll('.expand-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleTodoDetails(btn.dataset.todoId);
      });
    });
    
    // Edit events
    document.querySelectorAll('.edit-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.editTodo(btn.dataset.todoId);
      });
    });
    
    // Delete events
    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.deleteTodo(btn.dataset.todoId);
      });
    });
    
    // Checklist item events
    document.querySelectorAll('.checklist-item-checkbox').forEach(checkbox => {
      checkbox.addEventListener('change', (e) => {
        e.stopPropagation();
        this.toggleChecklistItem(checkbox.dataset.todoId, parseInt(checkbox.dataset.itemIndex));
      });
    });
  }

  // Modal functions
  openTodoModal(todoId = null) {
    this.currentEditingTodoId = todoId;
    
    if (todoId) {
      // Edit mode
      const todo = todoApp.getTodo(todoId);
      if (!todo) return;
      
      document.getElementById('modal-title').textContent = 'Edit Todo';
      document.getElementById('todo-title').value = todo.title;
      document.getElementById('todo-description').value = todo.description;
      document.getElementById('todo-duedate').value = todo.dueDate;
      document.getElementById('todo-priority').value = todo.priority;
      document.getElementById('todo-notes').value = todo.notes;
      
      // Populate checklist
      this.checklistContainer.innerHTML = '';
      todo.checklist.forEach(item => {
        this.addChecklistInput(item.text, item.completed);
      });
    } else {
      // Create mode
      document.getElementById('modal-title').textContent = 'Add New Todo';
      this.todoForm.reset();
      this.checklistContainer.innerHTML = '';
      // Set default date to today
      document.getElementById('todo-duedate').value = format(new Date(), 'yyyy-MM-dd');
    }
    
    this.todoModal.style.display = 'flex';
  }

  closeTodoModal() {
    this.todoModal.style.display = 'none';
    this.currentEditingTodoId = null;
    this.todoForm.reset();
  }

  openProjectModal() {
    this.projectModal.style.display = 'flex';
    this.projectForm.reset();
  }

  closeProjectModal() {
    this.projectModal.style.display = 'none';
    this.projectForm.reset();
  }

  // Form handlers
  handleTodoSubmit(e) {
    e.preventDefault();
    
    const title = document.getElementById('todo-title').value;
    const description = document.getElementById('todo-description').value;
    const dueDate = document.getElementById('todo-duedate').value;
    const priority = document.getElementById('todo-priority').value;
    const notes = document.getElementById('todo-notes').value;
    
    // Get checklist items
    const checklistInputs = document.querySelectorAll('.checklist-input');
    const checklist = Array.from(checklistInputs).map(input => ({
      text: input.value,
      completed: input.previousElementSibling?.checked || false
    })).filter(item => item.text.trim() !== '');
    
    if (this.currentEditingTodoId) {
      // Update existing todo
      todoApp.updateTodo(this.currentEditingTodoId, {
        title,
        description,
        dueDate,
        priority,
        notes,
        checklist
      });
    } else {
      // Create new todo
      todoApp.createTodo(title, description, dueDate, priority, notes, checklist);
    }
    
    this.saveAndRender();
    this.closeTodoModal();
  }

  handleProjectSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('project-name').value;
    const project = todoApp.createProject(name);
    
    // Switch to new project
    todoApp.setCurrentProject(project.id);
    
    this.saveAndRender();
    this.closeProjectModal();
  }

  // Checklist management
  addChecklistInput(text = '', completed = false) {
    const item = document.createElement('div');
    item.className = 'checklist-item';
    item.innerHTML = `
      <input type="checkbox" class="checklist-checkbox" ${completed ? 'checked' : ''}>
      <input type="text" class="checklist-input" value="${this.escapeHtml(text)}" placeholder="Checklist item...">
      <button type="button" class="remove-checklist-item">×</button>
    `;
    
    item.querySelector('.remove-checklist-item').addEventListener('click', () => {
      item.remove();
    });
    
    this.checklistContainer.appendChild(item);
  }

  // Todo actions
  toggleTodoComplete(todoId) {
    todoApp.toggleTodoComplete(todoId);
    this.saveAndRender();
  }

  toggleTodoDetails(todoId) {
    const detailsDiv = document.querySelector(`.todo-details[data-todo-id="${todoId}"]`);
    const expandIcon = document.querySelector(`.expand-btn[data-todo-id="${todoId}"] .expand-icon`);
    
    if (detailsDiv.style.display === 'none') {
      detailsDiv.style.display = 'block';
      expandIcon.textContent = '▲';
    } else {
      detailsDiv.style.display = 'none';
      expandIcon.textContent = '▼';
    }
  }

  editTodo(todoId) {
    this.openTodoModal(todoId);
  }

  deleteTodo(todoId) {
    if (confirm('Are you sure you want to delete this todo?')) {
      todoApp.deleteTodo(todoId);
      this.saveAndRender();
    }
  }

  toggleChecklistItem(todoId, itemIndex) {
    const todo = todoApp.getTodo(todoId);
    if (todo) {
      todo.toggleChecklistItem(itemIndex);
      this.saveAndRender();
    }
  }

  // Project actions
  switchProject(projectId) {
    todoApp.setCurrentProject(projectId);
    this.saveAndRender();
  }

  deleteProject(projectId) {
    if (confirm('Are you sure you want to delete this project? All todos in it will be lost.')) {
      todoApp.deleteProject(projectId);
      this.saveAndRender();
    }
  }

  updateProjectName() {
    const currentProject = todoApp.getCurrentProject();
    if (currentProject) {
      this.currentProjectName.textContent = currentProject.name;
    }
  }

  // Save to localStorage and re-render
  saveAndRender() {
    storage.saveData(todoApp.projects, todoApp.currentProjectId);
    this.render();
  }

  // Utility functions
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  getPriorityIcon(priority) {
    switch (priority) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '';
    }
  }
}

export default DOMController;
