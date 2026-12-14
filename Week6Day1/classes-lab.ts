//Task 1
class Book{
    title : string = "";
    author : string = "";

    constructor(title : string, author : string){
        this.title = title;
        this.author = author;
    }

    getInfo() : string{
        return `${this.title} by ${this.author}`;
    }
}

let b1 = new Book("TypeScript Basics", "Asha");
console.log(b1.getInfo());

//Task 2
class LibraryMember{
    readonly memberId: string;
    private borrowedCount = 0;

    borrow() : void{
        if (this.borrowedCount == 3) console.log("Limit reached: you can borrow only 3 books");
        else this.borrowedCount++;
    }

    getBorrowedCount() : number{
        return this.borrowedCount;
    }

}

let lm = new LibraryMember;
lm.borrow();
lm.borrow();
lm.borrow();
lm.borrow();
console.log("Borrowed count: " + lm.getBorrowedCount());

//lm.memberId = "brad";//Cannot assign to 'memberId' because it is a read-only
//borrow();// Cannot find name 'borrow'.

//Task 3
class Laptop{
    public brand : string;
    private price : number;

    constructor(brand : string, price : number){
        this.brand = brand;
        this.price = price;
    }

    priceAfterDiscount(percent : number) : number {
        return this.price * (1 - percent / 100);
    }
}

let lp = new Laptop("Dell", 50000);
console.log(`${lp.brand} after 10% discount: ${lp.priceAfterDiscount(10)}`);

//Task 4
class Result{
    private _score = 0;

    setscore(value : number) : void {
        if(value < 0 || value > 100) console.log(`Invalid score: ${value}`);
        else this._score = value;
    }

    getgrade(): string{
        if (this._score >= 90) return "A";
        else if (this._score >= 75) return "B";
        else if(this._score >= 50) return "C";
        else return "F";
    }
}

let rt = new Result;
rt.setscore(120);
rt.setscore(82);
console.log(`Grade: ${rt.getgrade()}`);

//Task 5
class IdGenerator{
    static nextId = 1;
    static generate() : string{
        let gen = `EMP-${this.nextId}`;
        this.nextId++;
        return gen;
    }
}

console.log(`${IdGenerator.generate()} ${IdGenerator.generate()} ${IdGenerator.generate()}`);

//Task 6
class Employee{
    name : string = "";
    salary : number = 0;

    constructor(name : string, salary : number){
        this.name = name;
        this.salary = salary;
    }

    describe() : string {
        return `${this.name} earns ₹${this.salary}`;
    }
}

class Manager extends Employee{
    teamSize : number = 0;

    constructor(name : string, salary : number, teamSize : number){
        super(name, salary);
        this.teamSize = teamSize;
    }

    describe() : string {
        return `${super.describe()} +  and manages ${this.teamSize} people`;
    }
}

let emp = new Employee("Frank", 45000);
let man = new Manager("Daniel", 60000, 5);
console.log(emp.describe());
console.log(man.describe());

//Task 7
abstract class Vehicle{
    name : string = "";

    constructor (name : string){
        this.name = name;
    }

    abstract wheels() : number;

    info() : string{
        return `${this.name} has ${this.wheels} wheels`;
    }
}

class Car extends Vehicle{
    wheels() : number{
        return 4;
    }

}

class Bike extends Vehicle{
    wheels() : number{
        return 2;
    }
}

const vehicles : Vehicle[] = [new Car("Gas"), new Bike("Leg")];
for (const vehicle of vehicles) {
    console.log(vehicle.info());
}

//Task 8
interface Payable {
  pay(amount: number): string;
}

class UpiPayment implements Payable{
    upiId : string;

    constructor(upiId : string){
        this.upiId = upiId;
    }

    pay(amount: number) : string{
        return `Paid ₹${amount} using UPI (${this.upiId})`;
    }

}

class CardPayment implements Payable{
    cardNum : number;

    constructor (cardNum : number){
        this.cardNum = cardNum;
    }

    pay(amount : number): string{
        return `Paid ₹${amount} using card ending in ${this.cardNum}`;
    }
}

const paids : Payable[] = [new UpiPayment("asha@okbank"), new CardPayment(4321)];

for (const paid of paids) {
    console.log(paid.pay(500));
}

//Abstract classes arent fully implemented and to be finished by child classes
//Interfaces declare contracts that a class can implement