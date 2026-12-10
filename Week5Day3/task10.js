"use strict";

class Employee { // parent class
    // Private property, can only be changed inside the class
    #salary;
    constructor(name, id, salary) {
        this.name = name;
        this.id = id;
        this.#salary = salary;
    }

    get salary() { //salary getter
        return this.#salary;
    }

    displayDetails() {
        console.log(`Name: ${this.name}\nID: ${this.id}\nSalary: \$${this.#salary}\n`);
    }
}


class PermanentEmployee extends Employee { // class extends employee
    #bonus;
    constructor(name, id, salary, bonus) {
        super(name, id, salary);// calls the employee constructor
        this.#bonus = bonus;
    }

    // Override displayDetails() to also show the bonus and total salary
    displayDetails() {
        super.displayDetails();//prints parent class function
        let totalSalary = this.salary + this.#bonus;
        console.log(`^\nBonus: \$${this.#bonus}\nTotal Salary: \$${totalSalary}`); //displays additional output
    }
}

console.log("Employee");
let employee = new Employee("Daniel", 247, 50000);
employee.displayDetails();

console.log("Permanent Employee");
let permanentEmployee = new PermanentEmployee("Danny", 445, 60000, 5000);
permanentEmployee.displayDetails();