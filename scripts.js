// ===== Typing Effect =====
const typing = document.querySelector(".typing");

if (typing) {
    const text = "Every love story is beautiful... But ours is my favorite. ❤️";
    typing.innerHTML = "";
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            typing.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 60);
        }
    }

    typeWriter();
}

// ===== Floating Hearts =====
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";

    const hearts = ["❤️","💖","💕","💗","💘"];
    heart.innerHTML = hearts[Math.floor(Math.random()*hearts.length)];

    heart.style.left = Math.random()*100 + "vw";
    heart.style.fontSize = (20 + Math.random()*20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    },7000);
}

setInterval(createHeart,300);

// ===== Forgive Button =====
const forgiveBtn= document.getElementById("forgive");
const popup = document.getElementById("popup");

if(forgiveBtn && popup){

    forgiveBtn.addEventListener("click",function(){

        popup.classList.add("show");

        popup.innerHTML = `
            <h1 style="font-size:90px;">❤️</h1>

            <h2>
                Thank You Jiya ❤️
                <br><br>
                You just made me the happiest person.
                <br><br>
                I Love You Forever and ever and ever my cutiepiee ❤️
            </h2>

            <br>

            <button id="closePopup"
            style="
            padding:15px 35px;
            border:none;
            border-radius:50px;
            background:#ff2e63;
            color:white;
            font-size:18px;
            cursor:pointer;">
            Close ❤️
            </button>
        `;

        document.getElementById("closePopup").onclick=function(){

            popup.classList.remove("show");

        }

        fireworks();

    });

}

// ===== Fireworks =====
function fireworks(){

    for(let i=0;i<120;i++){

        setTimeout(()=>{

            const spark=document.createElement("div");

            spark.innerHTML="✨";

            spark.style.position="fixed";
            spark.style.left=Math.random()*100+"vw";
            spark.style.top=Math.random()*100+"vh";
            spark.style.fontSize=(15+Math.random()*20)+"px";
            spark.style.pointerEvents="none";

            document.body.appendChild(spark);

            setTimeout(()=>{

                spark.remove();

            },1500);

        },i*20);

    }

}

// ===== Change Title =====
const titles=[
"Zahed ❤️ Jiya",
"I Love You ❤️",
"Forever Together ❤️",
"Please Forgive Me ❤️"
];

let t=0;

setInterval(()=>{

document.title=titles[t];

t++;

if(t>=titles.length) t=0;

},3000);