let numberinput = document.querySelector('#numberinput');
let button = document.querySelector('#btnbutton');
let button2 = document.querySelector('#btnbutton2');
let button3 = document.querySelector('#btnbutton3');

let timerDisplay = document.querySelector('#timerDisplay'); 

let timer;
let tempo;

button.addEventListener('click', () => {
   
    if (!tempo || tempo <= 0) {
        tempo = Number(numberinput.value);
    }
   
    timerDisplay.innerText = tempo;

    clearInterval(timer);
    
    timer = setInterval(() => {
        tempo--;
 
        timerDisplay.innerText = tempo; 
        
        if (tempo <= 0) {
            clearInterval(timer);
        }
    }, 1000);
});

button2.addEventListener('click', () => {
    clearInterval(timer);
});

button3.addEventListener('click', () => {
    clearInterval(timer);
    numberinput.value = '';
    tempo = 0;
   
    timerDisplay.innerText = '0'; 
});