// 1
const laptops = [
  { model: "Dell XPS 13", price: 1800 },
  { model: "MacBook Pro 14", price: 2499 },
  { model: "Lenovo ThinkPad X1", price: 2100 },
  { model: "Asus Zephyrus G14", price: 1999 },
];
const mostExpensive = laptops.reduce((max, laptop) =>
  laptop.price > max.price ? laptop : max,
);
console.log(mostExpensive);

// 2
const rectangle = {
  width: 10,
  height: 5,
  getArea() {
    return this.width * this.height;
  },
};
console.log(rectangle.getArea());

// 3
const students = [
  { name: "Giorgi", score: 85, passed: true },
  { name: "Nika", score: 50, passed: false },
  { name: "Mariam", score: 92, passed: true },
  { name: "Luka", score: 60, passed: false },
];
students.forEach((student) => {
  if (student.passed) console.log(student.name);
});

// 4
const products = [
  { title: "Pencil", price: 2 },
  { title: "Notebook", price: 5 },
  { title: "Backpack", price: 35 },
  { title: "Ruler", price: 3 },
  { title: "Calculator", price: 40 },
];
const cheapTitles = products.filter((p) => p.price < 10).map((p) => p.title);
console.log(cheapTitles);

// 5
const movies = [
  { title: "Inception", rating: 9 },
  { title: "Avatar", rating: 7.5 },
  { title: "Joker", rating: 8.2 },
  { title: "Tenet", rating: 6.9 },
];
movies.sort((a, b) => a.rating - b.rating);
console.log(movies);

// 6
const phones = [
  { model: "iPhone 15", price: 1200 },
  { model: "Samsung Galaxy S24", price: 950 },
  { model: "Xiaomi Redmi 13", price: 250 },
  { model: "Pixel 8", price: 800 },
];
const cheapestModel = phones.reduce((min, phone) =>
  phone.price < min.price ? phone : min,
).model;
console.log(cheapestModel);

// 7
const books = [
  { title: "Harry Potter", pages: 500 },
  { title: "The Little Prince", pages: 120 },
  { title: "Lord of the Rings", pages: 700 },
  { title: "Animal Farm", pages: 250 },
];
books.forEach((book) => {
  if (book.pages > 300) console.log(book);
});

// 8
const phonesToSum = [
  { model: "iPhone 15", price: 1200 },
  { model: "Samsung Galaxy S24", price: 950 },
  { model: "Xiaomi Redmi 13", price: 250 },
  { model: "Pixel 8", price: 800 },
];
phonesToSum.sort((a, b) => a.price - b.price);
console.log(phonesToSum);
const totalPrice = phonesToSum.reduce((sum, phone) => sum + phone.price, 0);
console.log(totalPrice);
