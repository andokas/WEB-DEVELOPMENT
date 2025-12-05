const myLibrary = [];

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

// Add toggleRead method to Book prototype
Book.prototype.toggleRead = function() {
    this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    return newBook;
}

function displayBooks() {
    const libraryDisplay = document.getElementById('libraryDisplay');
    libraryDisplay.innerHTML = '';

    if (myLibrary.length === 0) {
        libraryDisplay.innerHTML = `
            <div class="empty-state">
                <h2>No books in your library yet</h2>
                <p>Click the "New Book" button to add your first book!</p>
            </div>
        `;
        return;
    }

    myLibrary.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.classList.add('book-card');
        bookCard.setAttribute('data-book-id', book.id);

        bookCard.innerHTML = `
            <h3>${book.title}</h3>
            <p class="author">by ${book.author}</p>
            <p class="pages">${book.pages} pages</p>
            <span class="read-status ${book.read ? 'read' : 'not-read'}">
                ${book.read ? 'Read' : 'Not Read'}
            </span>
            <div class="card-actions">
                <button class="btn ${book.read ? 'btn-warning' : 'btn-success'} toggle-read-btn">
                    ${book.read ? 'Mark as Unread' : 'Mark as Read'}
                </button>
                <button class="btn btn-danger remove-btn">Remove</button>
            </div>
        `;

        libraryDisplay.appendChild(bookCard);
    });

    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', handleRemoveBook);
    });

    // Add event listeners to toggle read buttons
    document.querySelectorAll('.toggle-read-btn').forEach(button => {
        button.addEventListener('click', handleToggleRead);
    });
}

function handleRemoveBook(e) {
    const bookCard = e.target.closest('.book-card');
    const bookId = bookCard.getAttribute('data-book-id');
    
    // Find and remove book from array
    const bookIndex = myLibrary.findIndex(book => book.id === bookId);
    if (bookIndex !== -1) {
        myLibrary.splice(bookIndex, 1);
        displayBooks();
    }
}

function handleToggleRead(e) {
    const bookCard = e.target.closest('.book-card');
    const bookId = bookCard.getAttribute('data-book-id');
    
    // Find book and toggle its read status
    const book = myLibrary.find(book => book.id === bookId);
    if (book) {
        book.toggleRead();
        displayBooks();
    }
}

// DOM elements
const newBookBtn = document.getElementById('newBookBtn');
const bookDialog = document.getElementById('bookDialog');
const bookForm = document.getElementById('bookForm');
const cancelBtn = document.getElementById('cancelBtn');

// Show dialog when "New Book" button is clicked
newBookBtn.addEventListener('click', () => {
    bookDialog.showModal();
});

// Close dialog when "Cancel" button is clicked
cancelBtn.addEventListener('click', () => {
    bookDialog.close();
    bookForm.reset();
});

// Handle form submission
bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const pages = parseInt(document.getElementById('pages').value);
    const read = document.getElementById('read').checked;

    addBookToLibrary(title, author, pages, read);
    displayBooks();
    
    bookForm.reset();
    bookDialog.close();
});

// Add some sample books for testing
addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 295, true);
addBookToLibrary('1984', 'George Orwell', 328, false);
addBookToLibrary('To Kill a Mockingbird', 'Harper Lee', 324, true);

// Initial display
displayBooks();
