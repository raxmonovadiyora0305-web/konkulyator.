class Calculator {
    constructor() {
        this.display = document.querySelector('.display');
        this.clear();
        this.setupEventListeners();
    }

    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                computation = prev / current;
                break;
            default:
                return;
        }
        
        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
    }

    toggleSign() {
        this.currentOperand = (parseFloat(this.currentOperand) * -1).toString();
    }

    calculatePercentage() {
        this.currentOperand = (parseFloat(this.currentOperand) / 100).toString();
    }

    updateDisplay() {
        this.display.value = this.currentOperand;
        if (this.operation != null) {
            this.display.value = `${this.previousOperand} ${this.operation} ${this.currentOperand}`;
        }
    }

    setupEventListeners() {
        document.querySelectorAll('.number-btn').forEach(button => {
            button.addEventListener('click', () => {
                this.appendNumber(button.getAttribute('data-number'));
                this.updateDisplay();
            });
        });

        document.querySelectorAll('.operator-btn').forEach(button => {
            button.addEventListener('click', () => {
                this.chooseOperation(button.getAttribute('data-operator'));
                this.updateDisplay();
            });
        });

        document.querySelectorAll('.function-btn').forEach(button => {
            button.addEventListener('click', () => {
                const action = button.getAttribute('data-action');
                
                switch (action) {
                    case 'clear':
                        this.clear();
                        break;
                    case 'toggle-sign':
                        this.toggleSign();
                        this.updateDisplay();
                        break;
                    case 'percentage':
                        this.calculatePercentage();
                        this.updateDisplay();
                        break;
                }
            });
        });

        document.querySelector('.equals-btn').addEventListener('click', () => {
            this.compute();
            this.updateDisplay();
        });

        document.addEventListener('keydown', (event) => {
            if (event.key >= '0' && event.key <= '9') {
                this.appendNumber(event.key);
                this.updateDisplay();
            } else if (event.key === '.') {
                this.appendNumber('.');
                this.updateDisplay();
            } else if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
                this.chooseOperation(event.key);
                this.updateDisplay();
            } else if (event.key === 'Enter' || event.key === '=') {
                this.compute();
                this.updateDisplay();
            } else if (event.key === 'Escape') {
                this.clear();
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});