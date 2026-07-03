let students = [
  {
    name: "ajeesh",
    id: 101,
    mark: 85
  },
  {
    name: "John",
    id: 102,
    mark: 45
  },
  {
    name: "Arun",
    id: 103,
    mark: 25
  }
];

// 1. Print all students
console.log("All Students:");
for (let i = 0; i < students.length; i++) {
  console.log(students[i]);
}

// 2. Print only student names
console.log("Student Names:");
for (let i = 0; i < students.length; i++) {
  console.log(students[i].name);
}

// 3. Find student ID 102
console.log("Student with ID 102:");
for (let i = 0; i < students.length; i++) {
  if (students[i].id === 102) {
    console.log(students[i]);
  }
}

// 4. Print students who passed (mark >= 35)
console.log("Passed Students:");
for (let i = 0; i < students.length; i++) {
  if (students[i].mark >= 35) {
    console.log(students[i]);
  }
}

// 5. Count total students
console.log("Total Students:", students.length);


let employees = [
  { name: "ajeesh", salary: 30000 },
  { name: "John", salary: 45000 },
  { name: "Arun", salary: 60000 }
];

// 1. Find highest salary
let highest = employees[0].salary;
for (let i = 0; i < employees.length; i++) {
  if (employees[i].salary > highest) {
    highest = employees[i].salary;
  }
}
console.log("Highest Salary:", highest);

// 2. Find lowest salary
let lowest = employees[0].salary;
for (let i = 0; i < employees.length; i++) {
  if (employees[i].salary < lowest) {
    lowest = employees[i].salary;
  }
}
console.log("Lowest Salary:", lowest);

// 3. Add ₹5000 bonus
console.log("Salary After Bonus:");
for (let i = 0; i < employees.length; i++) {
  employees[i].salary = employees[i].salary + 5000;
  console.log(employees[i]);
}

// 4. Print total salary
let totalSalary = 0;
for (let i = 0; i < employees.length; i++) {
  totalSalary = totalSalary + employees[i].salary;
}
console.log("Total Salary:", totalSalary);

// 5. Print employees earning above ₹40,000
console.log("Employees earning above ₹40,000:");
for (let i = 0; i < employees.length; i++) {
  if (employees[i].salary > 40000) {
    console.log(employees[i]);
  }
}


let products = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1500 }
];

// 1. Print product names
console.log("Product Names:");
for (let i = 0; i < products.length; i++) {
  console.log(products[i].name);
}

// 2. Print total bill
let totalBill = 0;
for (let i = 0; i < products.length; i++) {
  totalBill = totalBill + products[i].price;
}
console.log("Total Bill:", totalBill);

// 3. Search product "Mouse"
console.log("Search Product:");
for (let i = 0; i < products.length; i++) {
  if (products[i].name === "Mouse") {
    console.log(products[i]);
  }
}

// 4. Apply 10% discount
console.log("After 10% Discount:");
for (let i = 0; i < products.length; i++) {
  products[i].price = products[i].price - (products[i].price * 10 / 100);
  console.log(products[i]);
}

// 5. Print final bill
let finalBill = 0;
for (let i = 0; i < products.length; i++) {
  finalBill = finalBill + products[i].price;
}
console.log("Final Bill:", finalBill);



let account = {
  name: "ajeesh",
  balance: 50000
};

// 1. Deposit ₹10,000
account.balance = account.balance + 10000;
console.log("After Deposit:", account.balance);

// 2. Withdraw ₹5,000
account.balance = account.balance - 5000;
console.log("After Withdraw:", account.balance);

// 3. Print current balance
console.log("Current Balance:", account.balance);

// 4. Check balance is below ₹20,000
if (account.balance < 20000) {
  console.log("Balance is below ₹20,000");
} else {
  console.log("Balance is above ₹20,000");
}

// 5. Print account details
console.log("Account Details:");
console.log(account);


let username = prompt("Enter Username:");
let password = prompt("Enter Password:");

if (username === "ajeesh" && password === "12345") {
  console.log("Welcome");
} else {
  console.log("Invalid Username or Password");
}

let signal = prompt("Enter Signal (Red / Yellow / Green):");

switch (signal) {
  case "red":
    console.log("Stop");
    break;

  case "yellow":
    console.log("Ready");
    break;

  case "green":
    console.log("Go");
    break;

  default:
    console.log("invalid Signal");
}

let balance = 50000;
let choice = Number(
  prompt("ATM Menu:\n1. Balance\n2. Deposit\n3. Withdraw\n4. Exit")
);

switch (choice) {
  case 1:
    console.log("Current Balance:", balance);
    break;

  case 2:
    let deposit = Number(prompt("Enter Deposit Amount:"));
    balance = balance + deposit;
    console.log("Updated Balance:", balance);
    break;

  case 3:
    let withdraw = Number(prompt("Enter Withdraw Amount:"));
    balance = balance - withdraw;
    console.log("Updated Balance:", balance);
    break;

  case 4:
    console.log("Exit");
    break;

  default:
    console.log("Invalid Choice");
}

let cricketscore = [10, 25, 40, 60, 80, 100];

// 1. Highest cricketscore

let highestcricketscore = cricketscore[0];
for (let i = 0; i < cricketscore.length; i++) {
  if (cricketscore[i] > highestcricketscore) {
    highestcricketscore = cricketscore[i];
  }
}
console.log("Highest cricketScore:",highestcricketscore);

// 2. Lowest score
let lowestcricketscore = cricketscore[0];
for (let i = 0; i < cricketscore.length; i++) {
  if (cricketscore[i] < lowest) {
    lowest = cricketscore[i];
  }
}
console.log("Lowest Score:", lowest);

// 3. Total score
let total = 0;
for (let i = 0; i < cricketscore.length; i++) {
  total = total + cricketscore[i];
}
console.log("Total Score:", total);

// 4. Average score
let average = total / cricketscore.length;
console.log("Average Score:", average);

let age = Number(prompt("Enter Your Age:"));
let booking = confirm("Do you want to book a movie ticket?");

if (booking && age >= 18) {
  console.log("Allow Movie");
} else {
  console.log("Not Allowed");
}


let token = Number(prompt("Enter Token:\n1. Doctor A\n2. Doctor B\n3. Doctor C"));

switch (token) {
  case 1:
    console.log("Appointment with Doctor A");
    break;

  case 2:
    console.log("Appointment with Doctor B");
    break;

  case 3:
    console.log("Appointment with Doctor C");
    break;

  default:
    console.log("Invalid Token");
}

let fruits = ["Apple", "Orange", "Banana"];

console.log("Original Array:", fruits);


fruits.push("Mango");
console.log("After push:", fruits);


fruits.pop();
console.log("After pop:", fruits);


fruits.shift();
console.log("After shift:", fruits);


fruits.unshift("Grapes");
console.log("After unshift:", fruits);


fruits.splice(1, 1, "Pineapple");
console.log("After splice:", fruits);


let newFruits = fruits.slice(0, 2);
console.log("After slice:", newFruits);


let employeessalary = [
  { name: "A", salary: 20000 },
  { name: "B", salary: 35000 },
  { name: "C", salary: 50000 },
  { name: "D", salary: 70000 }
];


let updatedSalary = employees.map(emp => {
  return { name: emp.name, salary: emp.salary + 5000 };
});
console.log("After map():", updatedSalary);

let highSalary = employees.filter(emp => emp.salary > 30000);
console.log("After filter():", highSalary);


let findSalary = employees.find(emp => emp.salary === 50000);
console.log("After find():", findSalary);


let totalSalaryemp = employees.reduce((total, emp) => {
  return total + emp.salary;
}, 0);
console.log("After reduce():", totalSalary);


let checkSome = employees.some(emp => emp.salary > 60000);
console.log("After some():", checkSome);

let checkEvery = employees.every(emp => emp.salary > 15000);
console.log("After every():", checkEvery);


let company = " Stackly IT ";


console.log("Uppercase:", company.toUpperCase());


console.log("Lowercase:", company.toLowerCase());


console.log("Trim:", company.trim());

//
console.log("Replace:", company.replace("IT", "Software"));


console.log("Includes:", company.includes("Stackly"));


console.log("Split:", company.trim().split(" "));


let count = 0;

let clock = setInterval(() => {
  let time = new Date();

  console.log(time.toLocaleTimeString());

  count++;

  if (count === 10) {
    clearInterval(clock);
    console.log("Clock Stopped");
  }
}, 1000);


fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {

    // 1. Print all product titles
    console.log("Product Titles:");
    products.forEach(product => {
      console.log(product.title);
    });

    // 2. Print only prices
    console.log("Prices:");
    products.forEach(product => {
      console.log(product.price);
    });

    // 3. Print products costing more than ₹100
    console.log("Products above 100:");
    products.forEach(product => {
      if (product.price > 100) {
        console.log(product);
      }
    });

    // 4. Count total products
    console.log("Total Products:", products.length);

    // 5. Print category names
    console.log("Categories:");
    products.forEach(product => {
      console.log(product.category);
    });

  })
  .catch(error => console.log(error));


let employeespayroll= [
  { id: 101, name: "Naveen", salary: 30000 },
  { id: 102, name: "John", salary: 45000 },
  { id: 103, name: "Arun", salary: 60000 }
];

// Function to view employees
function viewEmployees() {
  console.log("Employee List:");
  employees.forEach(emp => console.log(emp));
}

// Function to search employee by ID
function searchEmployee(id) {
  let emp = employees.find(e => e.id === id);
  if (emp) {
    console.log("Found:", emp);
  } else {
    console.log("Employee Not Found");
  }
}

// Function to add bonus
function addBonus(amount, callback) {
  employees = employees.map(emp => {
    return { ...emp, salary: emp.salary + amount };
  });
  callback();
}

// Callback function
function bonusAdded() {
  console.log("Bonus Added Successfully");
}

// Highest salary
function highestSalary() {
  let high = employees.reduce((max, emp) =>
    emp.salary > max ? emp.salary : max, employees[0].salary);
  console.log("Highest Salary:", high);
}

// Lowest salary
function lowestSalary() {
  let low = employees.reduce((min, emp) =>
    emp.salary < min ? emp.salary : min, employees[0].salary);
  console.log("Lowest Salary:", low);
}

// Total salary
function employeetotalSalary() {
  let total = employees.reduce((sum, emp) => sum + emp.salary, 0);
  console.log("Total Salary:", total);
}

// Filter salary above 40000
function filterSalary() {
  let result = employees.filter(emp => emp.salary > 40000);
  console.log("Salary Above 40000:", result);
}

// Employee report
function employeeReport() {
  employees.forEach(emp => {
    console.log('ID: ${emp.id}, Name: ${emp.name}, Salary: ₹${emp.salary}');
  });
}

// Current date & time
function currentDateTime() {
  let now = new Date();
  console.log("Current Date & Time:", now.toLocaleString());
}

// Fetch API data
function fetchEmployees() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => console.log("API Data:", data))
    .catch(error => console.log(error));
}

// Menu using switch
let choicenumber = Number(prompt(`
1 View Employees
2 Search Employee by ID
3 Add Bonus
4 Find Highest Salary
5 Find Lowest Salary
6 Calculate Total Salary
7 Filter Salary Above 40000
8 Print Employee Report
9 Display Current Date & Time
10 Fetch Employee Data from API
11 Exit
`));

switch (choice) {
  case 1:
    viewEmployees();
    break;

  case 2:
    let id = Number(prompt("Enter Employee ID:"));
    searchEmployee(id);
    break;

  case 3:
    addBonus(5000, bonusAdded);
    break;

  case 4:
    highestSalary();
    break;

  case 5:
    lowestSalary();
    break;

  case 6:
    totalSalary();
    break;

  case 7:
    filterSalary();
    break;

  case 8:
    employeeReport();
    break;

  case 9:
    currentDateTime();
    break;

  case 10:
    fetchEmployees();
    break;

  case 11:
    console.log("Exit");
    break;

  default:
    console.log("Invalid Choice");
}