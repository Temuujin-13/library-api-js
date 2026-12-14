const book = {
  id: 1,
  title: "Node.js Basics",
  author: "Bat",
  price: 45000,
  isAvailable: true,
};

console.log(book.title);
console.log(book["title"]);
console.log(book.isbn); 

book.price = 50000; 
console.log(book.price);


const books = [
  { id: 1, title: "Node.js Basics", price: 45000, isAvailable: true },
  { id: 2, title: "Express Guide", price: 52000, isAvailable: true },
  { id: 3, title: "Prisma ORM", price: 61000, isAvailable: false },
  { id: 4, title: "Clean Code", price: 38000, isAvailable: true },
];

const titles = books.map((item) => item.title);
const labels = books.map((item) => `${item.title} - ${item.price}`);

console.log(titles);
console.log(labels);
console.log("Length:", books.length);

const cheapBooks = books.filter((item) => item.price < 50000);
const availableBooks = books.filter((item) => item.isAvailable);
const book3 = books.find((item) => item.id === 3);
const book99 = books.find((item) => item.id === 99);

console.log(cheapBooks);
console.log(availableBooks);
console.log(book3 ?? "not found");
console.log(book99 ?? "not found"); 

function sum(a, b) {
  return a + b;
}

function isExpensive(item) {
  return item.price > 50000;
}

function getTitles(list) {
  return list.map((item) => item.title);
}

function countAvailable(list) {
  return list.filter((item) => item.isAvailable).length;
}

    const formatPrice = (price) => `${price}`;

console.log(sum(10, 25));
console.log(isExpensive(book));
console.log(getTitles(books));
console.log(countAvailable(books));
console.log(formatPrice(45000));