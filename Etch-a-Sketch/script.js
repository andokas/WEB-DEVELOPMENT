const container = document.getElementById('container');
const resetBtn = document.getElementById('resetBtn');

function createGrid(size) {
    // Clear existing grid
    container.innerHTML = '';

    // Calculate the size of each square
    const squareSize = 960 / size;

    // Create grid squares
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        
        // Add hover effect
        square.addEventListener('mouseenter', function() {
            this.classList.add('drawn');
        });

        container.appendChild(square);
    }
}

function resetGrid() {
    let newSize = prompt('Enter number of squares per side (max 100):');
    
    // Validate input
    newSize = parseInt(newSize);
    
    if (isNaN(newSize) || newSize < 1) {
        alert('Please enter a valid number!');
        return;
    }
    
    if (newSize > 100) {
        alert('Maximum size is 100! Setting to 100.');
        newSize = 100;
    }
    
    createGrid(newSize);
}

// Set up button click event
resetBtn.addEventListener('click', resetGrid);

// Create initial 16x16 grid
createGrid(16);