const args = process.argv.slice(2).map(Number); 
const sum = args.reduce((acc, val) => acc + val, 0); 
console.log(`Sum = ${sum}`);
