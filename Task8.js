let patients = [
    { name: "Rahul", age: 25 },
    { name: "Anjali", age: 30 },
    { name: "Amit", age: 17 }
];

patients.push({ name: "Priya", age: 40 });

let oldest = patients[0];

for (let patient of patients) {

    if (patient.age > oldest.age) {
        oldest = patient;
    }

}

console.log("Oldest Patient:", oldest);