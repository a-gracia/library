const myLibrary = [];

function Book(title, author, pages, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
  this.info = function () {
    read = this.read ? "read" : "not read yet";
    return (
      this.title + " by " + this.author + ", " + this.pages + " pages, " + read
    );
  };
}

function addBookToLibrary(library, book) {
  library.push(book);
}
