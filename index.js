// Завдання 1. Інформація про фільм
const movie = {
  title: 'Inception',
  director: 'Christopher Nolan',
  year: 2010,
  details: {
    genre: 'Sci-Fi',
    duration: 148,
    rating: 8.8,
  },
};

const {
  title,
  director: directorName,
  year,
  details: { genre, duration, rating },
  country = 'Unknown',
} = movie;

console.log(title);
console.log(directorName);
console.log(year);
console.log(genre);
console.log(rating);
console.log(country);

// Завдання 2. Робота з масивами та Spread
const frontend = ['HTML', 'CSS', 'JavaScript'];
const backend = ['Node.js', 'Express', 'MongoDB'];

const frontendCopy = [...frontend];
console.log(frontendCopy);

const fullStack = [...frontend, ...backend];
console.log(fullStack);

const technology = ['Git', ...frontend, ...backend, 'Docker'];
console.log(technology);

frontend.push(...backend);
console.log(frontend);

// Завдання 3. Rest та деструктуризація
const order = {
  id: 105,
  customer: 'Olha',
  product: 'Laptop',
  price: 1200,
  discount: 100,
  status: 'completed',
  delivery: 'Nova Poshta',
};

const { id, customer, product, ...additionalInfo } = order;
console.log(customer);
console.log(additionalInfo);

function calculateTotal(...args) {
  let summary = 0;

  for (let num of args) {
    summary += num;
  }

  console.log(summary);
  return summary;
}

calculateTotal(32, 45, 35);
calculateTotal(39, 30, 92, 402, 429, 137);
calculateTotal(39, 30, 92, 402, 429, 137, 438, 19373, 463, 6, 79);

// Завдання 4. Arrow Functions
const calculateDiscount = (price, discount) => {
  return price - (price * discount) / 100;
};

console.log(calculateDiscount(400, 5));
console.log(calculateDiscount(5000, 13));

const getInitials = (firstName, lastName) => {
  const name = String(firstName).toLocaleUpperCase();
  const surname = String(lastName).toLocaleUpperCase();

  return `${name[0]}.${surname[0]}.`;
};

console.log(getInitials('Masha', 'Minina'));
console.log(getInitials('davyd', 'lapin'));

const createUser = (name, age, city) => ({ name, age, city });
console.log(createUser('Anna', 23, 'Korosten'));
console.log(createUser('Misha', 43, 'Kharkiv'));

// Завдання 5. Callback Functions
function checkTemperature(onHot, onCold) {
  const temp = Number(prompt('What is the temperature now?'));

  if (temp >= 25) {
    onHot();
  } else {
    onCold();
  }
}

function showHotMessage() {
  alert('It`s hot now!');
}
function showColdMessage() {
  alert('It`s cold now!');
}

checkTemperature(showHotMessage, showColdMessage);
checkTemperature(
  function () {
    alert('Good weather today!');
  },
  function () {
    alert('Bad weather today!');
  }
);
checkTemperature(
  function () {
    alert('Maybe, it`s very hot');
  },
  function () {
    alert('Maybe, it`s a little bit cold');
  }
);
