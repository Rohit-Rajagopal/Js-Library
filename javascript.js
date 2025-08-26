const myLibrary = [];
const bookList = document.querySelector(".book-list");
const inputForm = document.querySelector(".form-input");
const data = inputForm.querySelectorAll('input');
const confirmButton = inputForm.querySelector('#form-submit');
const cancelButton = inputForm.querySelector('#form-cancel');
const showButton = document.querySelector(".show-dialog");
const formElement = inputForm.querySelector('form');

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
    let newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    displayBooks();
}

function displayBooks() {
    bookList.innerHTML = ''
    for (let book of myLibrary) {
        let li = document.createElement("li");
        let p = document.createElement("p");
        let deleteButton = document.createElement('button')
        let updateButton = document.createElement('button')
        p.textContent = `${book.title} - ${book.author}, ${book.pages} pages, ${book.read? "read":"unread"}`;
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("value", book.id);
        deleteButton.classList.add("delete");
        updateButton.textContent = "Update read status";
        updateButton.setAttribute("value", book.id);
        updateButton.classList.add("update");
        li.appendChild(p);
        li.appendChild(deleteButton);
        li.appendChild(updateButton);
        bookList.appendChild(li);
    }
}

function getFormDetails() {
    let title = data[0].value, author = data[1].value, pages = data[2].value, read = data[3].checked;
    addBookToLibrary(title, author, pages, read);
    inputForm.close();
}

function deleteBook(id) {
        for (let i = 0; i < myLibrary.length; i++) {
            if (myLibrary[i].id == id) {
                myLibrary.splice(i, 1);
                displayBooks();
            }
        }
}

function updateReadStatus(id) {
    for (let i = 0; i < myLibrary.length; i++) {
            if (myLibrary[i].id == id) {
                if (myLibrary[i].read) myLibrary[i].read = false;
                else myLibrary[i].read = true;
                displayBooks();
            }
        }
}

confirmButton.addEventListener('click', getFormDetails);
cancelButton.addEventListener('click', () => {
    inputForm.close()
});
showButton.addEventListener('click', () => {
    formElement.reset();
    inputForm.showModal();
});
bookList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) {
        deleteBook(e.target.value);
    }
    else if (e.target.classList.contains('update')) {
        updateReadStatus(e.target.value);
    }
})

