// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';

describe('Калькулятор', () => {
    it('сложение 5 + 3', async () => {
        // 1. Arrange: Создаем разметку калькулятора в виртуальном DOM
        document.body.innerHTML = `
            <div class="calc">
                <div class="calc-screen"><p>0</p></div>
                <div class="buttons">
                    <div class="btn ac">aC</div>
                    <div class="btn plus-minus">+/-</div>
                    <div class="btn percent bg-gray">%</div>
                    <div class="btn devision bg-orange">/</div>
                    <div class="btn seven">7</div>
                    <div class="btn eight">8</div>
                    <div class="btn nine">9</div> 
                    <div class="btn multiply bg-orange">x</div>
                    <div class="btn six">4</div>
                    <div class="btn five">5</div>
                    <div class="btn four">6</div>
                    <div class="btn minus bg-orange">-</div>
                    <div class="btn three">1</div>
                    <div class="btn two">2</div>
                    <div class="btn one">3</div>
                    <div class="btn plus bg-orange">+</div>
                    <div class="btn zero">0</div>
                    <div class="btn dot bg-gray">.</div>
                    <div class="btn equal bg-orange">=</div>
                </div>
            </div>
        `;

        // 2. Импортируем скрипт калькулятора, который повесит обработчики
        await import('./index');

        // 3. Находим кнопки
        const btn5 = document.querySelector('.five') as HTMLElement | null;
        const btnPlus = document.querySelector('.plus') as HTMLElement | null;
        const btn3 = document.querySelector('.one') as HTMLElement | null; // В твоей вёрстке класс .one содержит цифру 3!
        const btnEqual = document.querySelector('.equal') as HTMLElement | null;

        // 4. Act: Имитируем правильный порядок кликов (5 -> + -> 3 -> =)
        btn5?.click();
        btnPlus?.click();
        btn3?.click();
        btnEqual?.click();

        // 5. Assert: Проверяем дисплей
        const out = document.querySelector<HTMLElement>('.calc-screen p');
        expect(out?.textContent).toBe('8');
        
        // Очищаем DOM после теста
        document.body.innerHTML = '';
    });
});