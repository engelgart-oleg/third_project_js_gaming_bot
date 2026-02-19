"use strict";

// Gaming bot: Загадывание случайного числа от 1 до 100
function createGuessGame() {
    // Генерируем случайное число от 1 до 100
    const targetNumber = Math.floor(Math.random() * 100) + 1;

    // Внутренняя рекурсивная функция
    function play() {
        const userInput = prompt("Угадай число от 1 до 100");

        // 1. Проверка на "Отмену"
        if (userInput === null) {
            return alert("Игра окончена");
        }

        // Преобразуем ввод в число
        const userNumber = Number(userInput);

        // 2. Проверка: введено ли число (isNaN) или пустая строка
        if (isNaN(userNumber) || userInput.trim() === "") {
            alert("Введи число!");
            return play(); // Рекурсивный вызов (повтор попытки)
        }

        // 3. Сравнение чисел
        if (userNumber > targetNumber) {
            alert("Загаданное число меньше");
            return play(); // Рекурсивный вызов
        } else if (userNumber < targetNumber) {
            alert("Загаданное число больше");
            return play(); // Рекурсивный вызов
        } else {
            // 4. Победа!
            return alert("Поздравляю, Вы угадали!!!");
        }
    }

    // Возвращаем (запускаем) функцию игры
    return play();
}

// Запуск игры
createGuessGame();