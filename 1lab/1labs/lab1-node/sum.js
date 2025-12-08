const args = process.argv.slice(2).map(Number); // перетворюємо аргументи у числа
const sum = args.reduce((acc, val) => acc + val, 0); // підсумовуємо
console.log(`Sum = ${sum}`);
