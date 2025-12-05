// Todo class with all necessary properties
export class Todo {
  constructor(title, description, dueDate, priority, notes = '', checklist = []) {
    this.id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    this.title = title;
    this.description = description;
    this.dueDate = dueDate; // Store as ISO string for consistency
    this.priority = priority; // 'low', 'medium', 'high'
    this.notes = notes;
    this.checklist = checklist; // Array of {text: string, completed: boolean}
    this.completed = false;
    this.createdAt = new Date().toISOString();
  }

  toggleComplete() {
    this.completed = !this.completed;
  }

  updateTitle(newTitle) {
    this.title = newTitle;
  }

  updateDescription(newDescription) {
    this.description = newDescription;
  }

  updateDueDate(newDueDate) {
    this.dueDate = newDueDate;
  }

  updatePriority(newPriority) {
    this.priority = newPriority;
  }

  updateNotes(newNotes) {
    this.notes = newNotes;
  }

  updateChecklist(newChecklist) {
    this.checklist = newChecklist;
  }

  toggleChecklistItem(index) {
    if (this.checklist[index]) {
      this.checklist[index].completed = !this.checklist[index].completed;
    }
  }

  addChecklistItem(text) {
    this.checklist.push({ text, completed: false });
  }

  removeChecklistItem(index) {
    this.checklist.splice(index, 1);
  }

  // Convert plain object from JSON back to Todo instance
  static fromJSON(obj) {
    const todo = new Todo(
      obj.title,
      obj.description,
      obj.dueDate,
      obj.priority,
      obj.notes,
      obj.checklist
    );
    todo.id = obj.id;
    todo.completed = obj.completed;
    todo.createdAt = obj.createdAt;
    return todo;
  }
}
