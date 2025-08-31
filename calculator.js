let result = document.querySelector('.container .result-box input');
let btns = document.querySelectorAll('.container .btns-box .btn');
let evalBtn = document.querySelector('.container .btns-box .eval-btn');
let clrBtn = document.querySelector('.container .btns-box .clr-btn');
let delBtn = document.querySelector('.container .btns-box .delete-btn');


function factorial(n) {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    let fact = 1;
    for (let i = 2; i <= n; i++) {
        fact *= i;
    }
    return fact;
}

let getValue = (e) => {
    let btnText = e.target.innerHTML;

    if (btnText === '×') {
        btnText = '*';
    }
    if (btnText === '÷') {
        btnText = '/';
    }
    if(btnText== '^'){
        btnText='**';
    }
    if (btnText === 'sqrt') {
        try {
            result.value = Math.sqrt(parseFloat(result.value) || 0);
        } catch (err) {
            result.value = 'Error';
        }
        return; 
    }
    if (btnText === 'e') {
        try {
            result.value = Math.exp(parseFloat(result.value) || 0);
        } catch (err) {
            result.value = 'Error';
        }
        return; 
    }

    if (btnText === 'log') {
        try {
            result.value = Math.log10(parseFloat(result.value) || 0);
        } catch (err) {
            result.value = 'Error';
        }
        return; 
    }
    if (btnText === 'sin') {
        try {
            result.value = Math.sin((parseFloat(result.value))*(Math.PI /180) || 0);
        } catch (err) {
            result.value = 'Error';
        }
        return; 
    }
    if (btnText === 'cos') {
        try {
            result.value = Math.cos((parseFloat(result.value))*(Math.PI /180) || 0);
        } catch (err) {
            result.value = 'Error';
        }
        return; 
    }
    if (btnText === 'tan') {
        try {
            result.value = Math.tan((parseFloat(result.value))*(Math.PI /180) || 0);
        } catch (err) {
            result.value = 'Error';
        }
        return; 
    }
    if (btnText === 'abs') {
        try {
            result.value = Math.abs(parseFloat(result.value) || 0);
        } catch (err) {
            result.value = 'Error';
        }
        return; 
    }
    if (btnText === 'floor') {
        try {
            result.value = Math.floor(parseFloat(result.value) || 0);
        } catch (err) {
            result.value = 'Error';
        }
        return; 
    }

    if (btnText === 'X!') {
        try {
            result.value = factorial(parseInt(result.value) || 0);
        } catch (err) {
            result.value = 'Error';
        }
        return; 
    }

    result.value += btnText;
};

evalBtn.addEventListener('click', () => {
    try {
        result.value = eval(result.value);
    } catch (err) {
        result.value = 'Error';
    }
});

clrBtn.addEventListener('click', () => {
    result.value = '';
});

delBtn.addEventListener('click', () => {
    result.value = result.value.substr(0, result.value.length - 1);
});

for (let i = 0; i < btns.length; i++) {
    btns[i].addEventListener('click', getValue);
}
