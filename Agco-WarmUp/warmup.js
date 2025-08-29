
let users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

const names = users.map(user => user.name);
console.log("1. Names only:", names);

let people = [
  { name: "Tom", age: 16 },
  { name: "Jerry", age: 18 },
  { name: "Spike", age: 22 }
];

const adults = people.filter(person => person.age >= 18);
console.log("2. Adults (18+):", adults); 

let people2 = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 32 },
  { name: "Charlie", age: 29 }
];

const oldestPerson = people2.reduce((oldest, current) => {
  return current.age > oldest.age ? current : oldest;
});
console.log("3. Oldest person:", oldestPerson); 

const oldestPersonAlt = people2.reduce((oldest, current) => {
  if (current.age > oldest.age) {
    return current;
  }
  return oldest;
});
console.log("3. Oldest person (alternative):", oldestPersonAlt);