// Импортируем стили
import './style.css';

// Находим элементы на странице
const btns = document.querySelector('.buttons');
const ac = document.querySelector('.ac');
const out = document.querySelector<HTMLElement>('.calc-screen p');

// 1. Описание структуры (интерфейса) состояния калькулятора
interface ICalc {
    a: string;
    b: string;
    sign: string;
    finish: boolean;
}

const digit = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.'];
const actions = ['-', '+', 'x', '/'];

// 2. Создаем один объект состояния с типом ICalc
const calc: ICalc = {
    a: '',
    b: '',
    sign: '',
    finish: false
};

// Функция полной очистки
function clearAll() {
    calc.a = '';
    calc.b = '';
    calc.sign = '';
    calc.finish = false;
    
    // Безопасно проверяем, существует ли экран вывода, и присваиваем строку '0'
    if (out) {
        out.textContent = '0';
    }
}

// Вешаем обработчик события на кнопку "AC"
if (ac) {
    ac.addEventListener('click', clearAll);
}

// Слушаем клики по кнопкам калькулятора
if (btns) {
    btns.addEventListener('click', (event) => {
        const target = event.target as HTMLElement;

        // Если кликнули не по кнопке, выходим
        if (!target.classList.contains('btn')) return;
        if (target.classList.contains('ac')) return;

        const key = target.textContent || '';

        if (digit.includes(key)) {
            if (calc.sign === '') {
                if (calc.finish) {
                    calc.a = key;  // Старая пятерка '5' стирается, и вместо неё пишется '7'
                    calc.finish = false;   //Выкл. режим "расчет завершен"
                } else {
                    calc.a += key;
                }
                if (out) {
                    out.textContent = calc.a;
                }
            } else {
                calc.b += key; 
                if (out) {
                    out.textContent = calc.b;
                }
            }
            return;
        }

        if (actions.includes(key)) {
            calc.sign = key;
            if (out) {
                out.textContent = calc.sign;
            }
            return;
        }

        if (key === '=') {
            // Если знак не выбран (ввели "2" и нажали "="), умножаем на себя
            if (calc.sign === '') {
                calc.sign = 'x';
                calc.b = calc.a;
            }

            // Если второе число не ввели (например, "5 + ="), приравниваем его к первому
            if (calc.b === '') {
                calc.b = calc.a;
            }

            // Переводим текст в числа для расчета
            const numA = Number(calc.a);
            const numB = Number(calc.b);
            let result = 0;

            switch (calc.sign) {
                case '+':
                    result = numA + numB;
                    break;
                case '-':
                    result = numA - numB;
                    break;
                case 'x':
                    result = numA * numB;
                    break;
                case '/':
                    result = numA / numB;
                    break;
            }

            // Переводим результат обратно в строку и записываем в calc.a
            calc.a = String(result);
            calc.finish = true;

            if (out) {
                out.textContent = calc.a;
            }
        }
    });
}
