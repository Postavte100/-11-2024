// Отримуємо аргументи, пропускаючи перші два (шлях до Node і файлу)
const args = process.argv.slice(2);

// Виводимо кожен аргумент у консоль
args.forEach(arg => {
    console.log(`ARG:${arg}`);
});
