

const myLibrary = [];

function Book(title, author, genre, pages, releaseyear,read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.genre = genre;
    this.pages = pages;
    this.releaseyear = releaseyear;
    this.read = read || false;
}

function addBookToLibrary(title, author, genre, pages, releaseyear, read)   {
    const newBook = new Book(title, author, genre, pages, releaseyear, read);
    myLibrary.push(newBook);
}

addBookToLibrary("to kill mockingbird", "Harper Lee", "Fiction", 281, 1961, false);

addBookToLibrary("1984", "George Orwell", "Genre: Dystopian / Political Fiction", 328, 1949,false);

addBookToLibrary("The Great Gatsby", "F. Scott Fitzgerald", "Classic", 180, 1925,false);

addBookToLibrary("The Catcher in the Rye", "J.D. Salinge", "Coming-of-age Fiction", 277, 1961,false);

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", "Fantasy / Adventure", 310, 1937,false);

addBookToLibrary("The Book of Healing", "Ibn Sina", "Philosophy, Medicine, Science", 1000 , 1027,false);

addBookToLibrary("The Book of Optics", "Ibn al-Haytham", "Physics, Optics", 600 , 1021,false);

addBookToLibrary("The Bible, the Qur’an and Science", "Dr. Maurice Bucaille", "Comparative Religion, Science", 250 , 1976,false);





function displayBooks() {
    const container = document.querySelector('.books-container');
    
    
    myLibrary.forEach(book => {
       
        const bookTile = document.createElement('div');
        bookTile.className = 'book-tile';
        
        
        bookTile.dataset.id = book.id; 
        
    bookTile.innerHTML = `
  <h3>${book.title}</h3>
  <p><strong>Author:</strong> ${book.author}</p>
  <p><strong>Genre:</strong> ${book.genre}</p>
  <p><strong>Pages:</strong> ${book.pages}</p>
  <p><strong>Year:</strong> ${book.releaseyear}</p>
  <button class="remove-btn">Remove</button>
  <button class="toggle-read-btn">Toggle Read</button>
`;
        
        container.appendChild(bookTile);
    });
}


displayBooks();


 document.getElementById('new-book-btn').addEventListener('click', function() {
            document.getElementById('book-form').style.display = 'block';
        });

        function hideForm() {
            document.getElementById('book-form').style.display = 'none';
       
            document.getElementById('title').value = '';
            document.getElementById('author').value = '';
            document.getElementById('genre').value = '';
            document.getElementById('pages').value = '';
            document.getElementById('releaseyear').value = '';
            document.getElementById('read').checked = false;
        }

       
        function addBookFromForm() {
            const title = document.getElementById('title').value.trim();
            const author = document.getElementById('author').value.trim();
            const genre = document.getElementById('genre').value.trim();
            const pages = parseInt(document.getElementById('pages').value);
            const releaseyear = parseInt(document.getElementById('releaseyear').value);
            const read = document.getElementById('read').checked;
            
          
            if (title && author && genre && pages && releaseyear) {
                addBookToLibrary(title, author, genre, pages, releaseyear, read);
                displayBooks();
                hideForm(); 
            } else {
                alert('Please fill in all fields');
            }
        }

        
        function removeBook(bookId) {
            const index = myLibrary.findIndex(book => book.id === bookId);
            if (index > -1) {
                myLibrary.splice(index, 1);
                displayBooks();
            }
        }

        function toggleRead(bookId) {
            const book = myLibrary.find(book => book.id === bookId);
            if (book) {
                book.read = !book.read;
                displayBooks();
            }
        }

       
        displayBooks();