// split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;

console.log("ანგარიში:", bill);
console.log("ნაშთი:", leftover);
console.log("თითოს წილი:", share);

const isEven = friends % 2 === 0;
console.log("მეგობრების რაოდენობა არის ლუწი:", isEven);

const canPay = wallet >= share && bill > 0;
console.log("შემიძლია წილის გადახდა:", canPay);

console.log(Number("ten"));
