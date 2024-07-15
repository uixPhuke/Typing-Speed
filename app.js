const typingText = document.querySelector('.typing-text p')
const input = document.querySelector(".wrapper .input-field");
const time = document.querySelector(".time span b");
const mistakes = document.querySelector(".mistake span");
const wpm = document.querySelector(".wpm span");
const cpm = document.querySelector(".cpm span");
const btn = document.querySelector("button");
//set values

let timer;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = 0;
let mistake = 0;
let isTyping = false;


function loadParagraph() {
    const paragraph = ["Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.", "It has survived not only five centuries, but also the leap into electronic typesetting,It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of", "letters, as opposed to using 'Content here, content here', making it look like re, Lorem ipsum dolor sit amet,","consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore", "magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.","Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id es"
        
    ];
    const randomIndex = Math.floor(Math.random() * paragraph.length)
    typingText.innerHTML = '';
    for (const char of paragraph[randomIndex]) {
        typingText.innerHTML += `<span>${char}</span>`
    }
    typingText.querySelectorAll("span")[0].classList.add('active');
    document.addEventListener("keydown", () => input.focus())
    typingText.addEventListener("click",()=>{input.focus()})
    
}


//handle user input
function initTyping() {
    const char = typingText.querySelectorAll('span'); 
    const typedChar = input.value.charAt(charIndex);
    if (charIndex < char.length && timeLeft > 0) {

        if (!isTyping) {
            timer = setInterval(initTime, 1000);
            isTyping = true;
        }


        if (char[charIndex].innerText === typedChar) {
            char[charIndex].classList.add('correct');
            console.log("correct");
        } else {
            mistake++
            char[charIndex].classList.add("incorrect");
            console.log('incorrect')
        }
        charIndex++;
        char[charIndex].classList.add("active");
        mistakes.innerText = mistake;
        cpm.innerText=charIndex-mistake;
    }
    else {
        clearInterval(timer);
        input.innerText = '';
    }
   
}
function initTime() {
    if (timeLeft > 0) {
        timeLeft--;
        time.innerText = timeLeft;
        let  wpmVal = Math.round(
          ((charIndex - mistake) / 5 / (maxTime - timeLeft)) * 60
        );
        wpm.innerText = wpmVal;

    }
    else {
        clearInterval(timer);
    }
}

function reset() {
    loadParagraph();
    clearInterval(timer);
    timeLeft = maxTime;
     charIndex = 0;
     mistake = 0;
    isTyping = false;
    wpm.innerText = 0;
    cpm.innerText = 0;
    mistakes.innerText = 0;
    time.innerText = timeLeft;
    input.value = '';

}

input.addEventListener("input", initTyping);
loadParagraph();
btn.addEventListener("click", reset);
