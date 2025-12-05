// Project class to organize todos
export class Project {
  constructor(name) {
    this.id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    this.name = name;
    this.todos = [];
    this.createdAt = new Date().toISOString();
  }

  addTodo(todo) {
    this.todos.push(todo);
  }

  removeTodo(todoId) {
    this.todos = this.todos.filter(todo => todo.id !== todoId);
  }

  getTodo(todoId) {
    return this.todos.find(todo => todo.id === todoId);
  }

  updateName(newName) {
    this.name = newName;
  }

  getTodosByPriority(priority) {
    return this.todos.filter(todo => todo.priority === priority);
  }

  getCompletedTodos() {
    return this.todos.filter(todo => todo.completed);
  }

  getIncompleteTodos() {
    return this.todos.filter(todo => !todo.completed);
  }

  // Convert plain object from JSON back to Project instance
  static fromJSON(obj) {
    const project = new Project(obj.name);
    project.id = obj.id;
    project.createdAt = obj.createdAt;
    // Todos will be added separately after reconstruction
    project.todos = obj.todos || [];
    return project;
  }
}
