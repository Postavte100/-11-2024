const [operation, a, b] = process.argv.slice(2);
const num1 = Number(a);
const num2 = Number(b);

let result;
switch (operation) {
    case 'add': result = num1 + num2; break;
    case 'sub': result = num1 - num2; break;
    case 'mul': result = num1 * num2; break;
    case 'div': result = num1 / num2; break;
    default: result = 'Invalid operation';
}
console.log(`Result = ${result}`);
