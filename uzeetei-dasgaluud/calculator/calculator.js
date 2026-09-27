document.addEventListener("DOMContentLoaded", () => {
  window.appendToDisplay = function (value) {
    // make it global
    document.getElementById("display").value += value;
  };

  window.calculateResult = function () {
    let display = document.getElementById("display");
    try {
      display.value = eval(display.value);  // eval is maths
    } catch (error) {
      display.value = "You suck";
    }
  };

  window.dominate = function () {
    document.getElementById("display").value = 0;
  };

  window.backspace = function () {
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
  };

  window.calc = function() {
    document.getElementsByClassName('buttons1')[0].classList.remove('hidden');     // querySelector picks first
    document.getElementsByClassName('buttons2')[0].classList.add('hidden');
    document.querySelector('#current').classList.add('hidden');
  };
  window.curr = function() {
    document.getElementsByClassName('buttons1')[0].classList.add('hidden');
    document.getElementsByClassName('buttons2')[0].classList.remove('hidden');
    document.querySelector('#current').classList.remove('hidden');
  };

  
        //Discusting repetition
  window.yuan = function() {
    let current = document.querySelector('#current');
    let display = document.querySelector('#display');

    let currentAmount = parseFloat(display.value) || 0; //parseFloat() String => value

    if (current.textContent === "¥") {
        return;
    }
    else if (current.textContent === "₮") {
        display.value = (currentAmount * 0.0021).toFixed(2);  // toFixed(2)
        current.textContent = "¥";
    }
    else if (current.textContent === "€") {
        display.value = (currentAmount * 7.79).toFixed(2);
        current.textContent = "¥";
    }
    else {
        display.value = (currentAmount * 7.15).toFixed(2);
        current.textContent = "¥";
    }
};

window.tugruk = function() {
    let current = document.querySelector('#current');
    let display = document.querySelector('#display');

    let currentAmount = parseFloat(display.value) || 0;

    if (current.textContent === "₮") {
        return;
    }
    else if (current.textContent === "¥") {
        display.value = (currentAmount * 475).toFixed(2);
    }
    else if (current.textContent === "€") {
        display.value = (currentAmount * 3700).toFixed(2);
        current.textContent = "₮";
    }
    else {
        display.value = (currentAmount * 3400).toFixed(2);
        current.textContent = "₮";
    }
};

window.dolla = function() {
    let current = document.querySelector('#current');
    let display = document.querySelector('#display');

    let currentAmount = parseFloat(display.value) || 0;

    if (current.textContent === "$") {
        return;
    }
    else if (current.textContent === "₮") {
        display.value = (currentAmount * 0.00029).toFixed(2);
        current.textContent = "$";
    }
    else if (current.textContent === "¥") {
        display.value = (currentAmount * 0.14).toFixed(2);
        current.textContent = "$";
    }
    else {
        display.value = (currentAmount * 1.09).toFixed(2);
        current.textContent = "$";
    }
};

window.euro = function() {
    let current = document.querySelector('#current');
    let display = document.querySelector('#display');

    let currentAmount = parseFloat(display.value) || 0;

    if (current.textContent === "€") {
        return;
    }
    else if (current.textContent === "₮") {
        display.value = (currentAmount * 0.00027).toFixed(2);
        current.textContent = "€";
    }
    else if (current.textContent === "¥") {
        display.value = (currentAmount * 0.13).toFixed(2);
        current.textContent = "€";
    }
    else {
        display.value = (currentAmount * 0.92).toFixed(2);
        current.textContent = "€";
    }
};
});