"use strict";

// Gaming bot V2: Загадывание случайного числа от 1 до 100 с счетчиком попыток
function startNewGame() {
    // 1. Состояния в замыкании
    const targetNumber = Math.floor(Math.random() * 100) + 1;
    let attemptsLeft = 10;

    // Внутренняя рекурсивная функция
    function play() {
        // Проверяем, не закончились ли попытки перед началом хода
        if (attemptsLeft === 0) {
            if (confirm("Попытки закончились, хотите сыграть еще?")) {
                return startNewGame(); // Рекурсивный перезапуск всей игры
            } else {
                return alert("Игра окончена. До свидания!");
            }
        }

        const userInput = prompt(`Угадай число от 1 до 100. Осталось попыток: ${attemptsLeft}`);

        // 2. Обработка кнопки "Отмена"
        if (userInput === null) {
            return alert("Очень жаль, что вы уходите. До новых встреч!");
        }

        // Валидация ввода
        const userNumber = Number(userInput);

        if (isNaN(userNumber) || userInput.trim() === "") {
            alert("Введи число!");
            return play(); // Попытка не тратится, если введено не число
        }

        // 3. Основная игровая логика
        if (userNumber === targetNumber) {
            if (confirm("Поздравляю, Вы угадали!!! Хотели бы сыграть еще?")) {
                return startNewGame(); // Перезапуск
            } else {
                return alert("Спасибо за игру!");
            }
        } else {
            // Уменьшаем количество попыток
            attemptsLeft--;

            if (userNumber > targetNumber) {
                alert(`Загаданное число меньше, осталось попыток ${attemptsLeft}`);
            } else {
                alert(`Загаданное число больше, осталось попыток ${attemptsLeft}`);
            }

            return play(); // Переход к следующему шагу рекурсии
        }
    }

    // Возвращаем (запускаем) функцию игры
    return play();
}

// Запуск игры
startNewGame();