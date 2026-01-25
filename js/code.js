const myLibrary = [];

class Book {
  constructor(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
  }

  info = function () {
    read = this.read ? "read" : "not read yet";
    return (
      this.title + " by " + this.author + ", " + this.pages + " pages, " + read
    );
  };
}

function addBookToLibrary(library, book) {
  library.push(book);
}

function displayLibrary(library) {
  library.forEach((book) => {
    const clone = document.importNode(template.content, true);
    let td = clone.querySelectorAll("td");
    td[0].textContent = book.title;
    td[1].textContent = book.author;
    td[2].textContent = book.pages;
    td[3].textContent = book.read;

    let toggleReadButton = td[4].children[0];
    toggleReadButton.setAttribute("data-id", book.id);

    toggleReadButton.addEventListener("click", (e) => {
      let button = e.target;
      let bookId = button.getAttribute("data-id");
      toggleReadBook(myLibrary, bookId);
    });

    let deleteButton = td[5].children[0];
    deleteButton.setAttribute("data-id", book.id);

    deleteButton.addEventListener("click", (e) => {
      let button = e.target;
      let bookId = button.getAttribute("data-id");
      deleteBook(myLibrary, bookId);
    });

    tbody.appendChild(clone);
  });
}

function clearLibrary() {
  const rowCount = tbody.rows.length;

  // Loop in reverse to avoid index issues
  for (let i = rowCount - 1; i >= 0; i--) {
    tbody.deleteRow(i);
  }
}

function clearForm() {
  document.getElementById("new-book-form").reset();
}

function deleteBook(library, bookId) {
  let bookIndex = library.findIndex((item) => item.id == bookId);

  if (bookIndex > -1) {
    library.splice(bookIndex, 1);
  }

  clearLibrary();
  displayLibrary(myLibrary);
}

function toggleReadBook(library, bookId) {
  let bookIndex = library.findIndex((item) => item.id == bookId);

  if (bookIndex > -1) {
    let book = library[bookIndex];
    if (book.read) {
      library[bookIndex].read = false;
    } else {
      library[bookIndex].read = true;
    }
  }

  clearLibrary();
  displayLibrary(myLibrary);
}

const tbody = document.querySelector("tbody");
const template = document.querySelector("#bookrow");
const dialog = document.querySelector("dialog");
const addBookButton = document.querySelector("#add-book-button");
const closeButton = document.querySelector("dialog button");

const titleInput = document.querySelector('input[name="title"]');
const authorInput = document.querySelector('input[name="author"]');
const pagesInput = document.querySelector('input[name="pages"]');
const readInput = document.querySelector('input[name="read"]');
const newForm = document.querySelector("form");

titleInput.setCustomValidity("Title can't be empty");
authorInput.setCustomValidity("Author can't be empty");

titleInput.addEventListener("input", (e) => {
  if (titleInput.validity.valueMissing) {
    titleInput.setCustomValidity("Title can't be empty");
  } else {
    titleInput.setCustomValidity("");
  }
});

authorInput.addEventListener("input", (e) => {
  if (authorInput.validity.valueMissing) {
    authorInput.setCustomValidity("Author can't be empty");
  } else {
    authorInput.setCustomValidity("");
  }
});

pagesInput.addEventListener("input", (e) => {
  if (pagesInput.validity.valueMissing) {
    pagesInput.setCustomValidity("Pages can't be empty");
  } else {
    pagesInput.setCustomValidity("");
  }
});

addBookButton.addEventListener("click", () => {
  dialog.showModal();
});

closeButton.addEventListener("click", () => {
  dialog.close();
});

newForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let title = titleInput.value;
  let author = authorInput.value;
  let pages = pagesInput.value;
  let read = readInput.checked;

  let newBook = new Book(title, author, pages, read);
  addBookToLibrary(myLibrary, newBook);
  clearLibrary();
  displayLibrary(myLibrary);
  clearForm();
  dialog.close();
});

theHobbit = new Book("The Hobbit", "J.R.R. Tolkien", 295, false);
notNice = new Book("Not Nice", "Aziz Gazipura", 500, true);
genericBook = new Book("Generic title", "Generic author", 400, true);

addBookToLibrary(myLibrary, theHobbit);
addBookToLibrary(myLibrary, notNice);
addBookToLibrary(myLibrary, genericBook);

displayLibrary(myLibrary);
