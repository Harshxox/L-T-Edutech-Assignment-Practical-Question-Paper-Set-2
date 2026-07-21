let patients = [
    { name: "Rahul", age: 25 },
    { name: "Anjali", age: 16 },
    { name: "Amit", age: 35 },
    { name: "Priya", age: 15 }
];

for (let patient of patients) {

    if (patient.age < 18) {
        continue;
    }

    console.log(patient.name, patient.age);
}