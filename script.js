const startBtn = document.getElementById("startBtn");
const music = document.getElementById("music");

startBtn.addEventListener("click", () => {
music.play();
startBtn.innerHTML = "❤️ Selamat Menikmati Sayangggkuuu ❤️";
});

const startDate = new Date("2018-10-24");

function updateCounter(){

const now = new Date();

const diff = now - startDate;

const days = Math.floor(diff/(1000*60*60*24));

const hours = Math.floor(diff/(1000*60*60));

document.getElementById("loveCounter").innerHTML = `
❤️ ${days} Hari Bersama<br>
❤️ ${hours} Jam Bersama
`;
}

setInterval(updateCounter,1000);

updateCounter();

const surpriseBtn =
document.getElementById("surpriseBtn");

const finalMessage =
document.getElementById("finalMessage");

surpriseBtn.addEventListener("click",()=>{
finalMessage.style.display="block";
window.scrollTo({
top:document.body.scrollHeight,
behavior:"smooth"
});
});

for(let i=0;i<25;i++){

let heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDelay=
Math.random()*8+"s";

document.body.appendChild(heart);
}