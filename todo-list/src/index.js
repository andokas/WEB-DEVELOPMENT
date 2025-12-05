import './style.css';
import todoApp from './todoApp';
import storage from './storage';
import DOMController from './domController';

// Initialize the application
function init() {
  // Try to load data from localStorage
  const savedData = storage.loadData();
  
  if (savedData && savedData.projects.length > 0) {
    // Restore saved data
    todoApp.projects = savedData.projects;
    todoApp.currentProjectId = savedData.currentProjectId;
    console.log('Loaded data from localStorage');
  } else {
    // Initialize with default project
    todoApp.initialize();
    storage.saveData(todoApp.projects, todoApp.currentProjectId);
    console.log('Initialized with default project');
  }
  
  // Initialize DOM controller
  const domController = new DOMController();
  domController.init();
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
