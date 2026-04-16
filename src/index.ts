//1

function greetUser(name: string): string {
  return `Hello, ${name}!`;
}

const message: string = greetUser("World");
console.log(message);

//2

interface Person {
  name: string;
  age: number;
  city: string;
}

function printPersonInfo(person: Person): void {
  console.log(
    `Имя: ${person.name}, Возраст: ${person.age}, Город: ${person.city}`,
  );
}

const person: Person = {
  name: "Alice",
  age: 30,
  city: "New York",
};
printPersonInfo(person);

//3
function squareNumber(num: number): number {
  return num * num;
}

const result: number = squareNumber(5);
console.log(result);

//4
function isEven(num: number): boolean {
  return num % 2 === 0;
}
const numberToCheck: number = 10;
const isNumberEven: boolean = isEven(numberToCheck);
console.log(`${numberToCheck} чётное: ${isNumberEven}`);
//5
interface Student {
  name: string;
  grade: number;
}

function printStudentInfo(student: Student): void {
  console.log(`Студент: ${student.name}, Оценка: ${student.grade}`);
}
const student: Student = {
  name: "Bob",
  grade: 85,
};
printStudentInfo(student);
//6
function logMessage(message: string): void {
  console.log(message);
}
logMessage("Информационное сообщение.");
