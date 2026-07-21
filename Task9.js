let patients = [
    { name: "Rahul", age: 25 },
    { name: "Anjali", age: 30 },
    { name: "Amit", age: 17 },
    { name: "Priya", age: 40 }
];

patients.pop();

patients.sort(function(a, b) {
    return a.age - b.age;
});

console.log(patients);