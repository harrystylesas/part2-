
document.addEventListener("DOMContentLoaded", () => {
  const book = document.getElementById("bookCard");
  if (!book) return;

  book.addEventListener("click", () => {
    book.classList.toggle("open");
  });
});