const no = document.getElementById("no");
const yes = document.getElementById("yes");

const question = document.getElementById("question");
const love = document.getElementById("love");
const text = document.getElementById("text");

const msg = "Спасибо тебе, котёнок, что ты есть, я правда по-настоящему счастлив рядом с тобой 💖💖💖";

// Кнопка "Да"
yes.onclick = () => {

    question.style.display = "none";
    love.classList.remove("hidden");

    let i = 0;

    const timer = setInterval(() => {

        text.textContent += msg[i] || "";
        i++;

        if(i > msg.length)
            clearInterval(timer);

    },40);

    // Сердечки
    setInterval(()=>{

        const heart = document.createElement("div");

        heart.className="heart";
        heart.innerHTML="❤️";

        heart.style.left=Math.random()*100+"vw";
        heart.style.fontSize=(20+Math.random()*20)+"px";

        document.body.appendChild(heart);

        setTimeout(()=>heart.remove(),6000);

    },200);
};


// Кнопка "Нет"
no.onclick = () => {
const no = document.getElementById("no");

// Случайная позиция кнопки
function moveNoButton() {

    const buttonWidth = no.offsetWidth;
    const buttonHeight = no.offsetHeight;

    const x = Math.random() * (window.innerWidth - buttonWidth);
    const y = Math.random() * (window.innerHeight - buttonHeight);

    no.style.position = "fixed";
    no.style.left = x + "px";
    no.style.top = y + "px";
}

// На компьютере убегает от мышки
no.addEventListener("mouseenter", moveNoButton);

// На телефоне прыгает при касании
no.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoButton();
});

// Если всё-таки успели нажать
no.addEventListener("click", (e) => {
    e.preventDefault();
    moveNoButton();
});
};