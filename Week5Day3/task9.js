"use strict";

// used class to create student object
class Student {
    constructor(name, rollNo, marks) {
        this.name = name;
        this.rollNo = rollNo;
        this.marks = marks;
    }

    //calculates average assuming only 3 marks
    getAverage() {
        return (this.marks[0] + this.marks[1] + this.marks[2])/3;
    }

    displayDetails() {
        console.log(`Name: ${this.name} | Roll No: ${this.rollNo} | Marks: ${this.marks}`);
    }
}
//initializes object
let student = new Student("Daniel", 207, [80, 82, 74]);
//calls class function
student.displayDetails();
console.log(`Average: ${student.getAverage()}`);
