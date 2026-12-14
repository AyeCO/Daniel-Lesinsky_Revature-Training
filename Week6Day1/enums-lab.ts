//Task 1
enum Direction{
    Up,
    Down,
    Left,
    Right
}

console.log(Direction.Up);
console.log(Direction.Down);
console.log(Direction.Left);
console.log(Direction.Right);

//Task 2
enum Priority{
    Low = 1,
    Medium,
    High,
}

enum HttpStatus{
    OK = 200,
    NotFound = 404,
    ServerError = 500,
}

console.log(Priority.Low);
console.log(Priority.Medium);
console.log(Priority.High);

console.log(HttpStatus.NotFound);

//Task 3
console.log(Direction[2]);

const hpri = Priority[3];
console.log(`Saved value 3 means: ${hpri}`);

//Task 4
function isUrgent(priority: Priority): boolean  {
    switch (priority){
        case Priority.High: return true;
        case Priority.Medium: return false;
        case Priority.Low: return false;
    }
}

console.log(isUrgent(Priority.Low));
console.log(isUrgent(Priority.High));
//console.log(isUrgent("High"));//Argument of type '"High"' is not assignable to parameter of type 'Priority'.(2345)

//Task 5
enum OrderStatus {
    Pending = "PENDING",
    Shipped = "SHIPPING",
    Delivered = "DELIVERED",
}

let status : OrderStatus = OrderStatus.Pending;
status = OrderStatus.Shipped;
console.log(status);

//try status = "SHIPPED";//Type '"SHIPPED"' is not assignable to type 'OrderStatus'.

//Task 6
function getMessage(s: OrderStatus): string  {
    switch (s){
        case OrderStatus.Pending: return "Your order is being prepared";
        case OrderStatus.Shipped: return "Your order is on the way";
        case OrderStatus.Delivered: return "Your order has arrived";
    }
}

console.log(getMessage(OrderStatus.Shipped));

//Task 7
console.log(Object.values(OrderStatus));
console.log(Object.keys(Direction));

console.log(Object.keys(Direction).filter((key) => isNaN(Number(key))));

//Task 8
function toOrderStatus(input: string): OrderStatus | undefined {
    return Object.values(OrderStatus).find(status => status === input);
}

console.log(toOrderStatus("DELIVERED"), toOrderStatus("LOST"));