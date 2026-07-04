/* ===========================================
   PREMIUM ROMANTIC WEBSITE
   script.js - PART 1
   Stars • Rose Petals • Music • Typewriter
=========================================== */

const stars = document.getElementById("stars");
const petals = document.getElementById("petals");
const music = document.getElementById("bgMusic");
const letter = document.getElementById("letter");
const ring = document.getElementById("ring");
const thanksBtn = document.getElementById("thanksBtn");

/* ---------- Create Stars ---------- */

for(let i=0;i<250;i++){

let star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

star.style.animationDuration=
(1+Math.random()*3)+"s";

star.style.animationDelay=
Math.random()*3+"s";

star.style.opacity=Math.random();

stars.appendChild(star);

}

/* ---------- Create Rose Petals ---------- */

for(let i=0;i<45;i++){

let petal=document.createElement("div");

petal.className="petal";

petal.style.left=Math.random()*100+"%";

petal.style.animationDuration=
(8+Math.random()*10)+"s";

petal.style.animationDelay=
Math.random()*10+"s";

petal.style.opacity=.4+Math.random();

petals.appendChild(petal);

}

/* ---------- Love Letter ---------- */

const message=`Hi Iflah ❤️

I made this little surprise
because I wanted to tell you
something from my heart.

You once told me that
you don't have an interest in love.

I respect your feelings.

I'm not here to force you.

I only wanted you to know
how much you mean to me.

Your smile,
your kindness,
and your presence
made my world brighter.

No matter what happens,

Thank you for reading my heart.

— Amjad ❤️`;

let i=0;

/* ---------- Start ---------- */

function startLetter(){

document.getElementById("openBtn").style.display="none";

music.play().catch(()=>{});

typeWriter();

}

/* ---------- Typewriter ---------- */

function typeWriter(){

if(i<message.length){

letter.innerHTML+=message.charAt(i);

i++;

setTimeout(typeWriter,35);

}else{

showRing();/* ===========================================
   script.js - PART 2
   Ring • Sparkles • Fireworks • Thank You
=========================================== */

/* ---------- Show Ring ---------- */

function showRing(){

    ring.style.display = "block";

    ring.animate([
        {transform:"scale(0) rotate(-180deg)",opacity:0},
        {transform:"scale(1.25) rotate(15deg)",opacity:1},
        {transform:"scale(1) rotate(0deg)",opacity:1}
    ],{
        duration:1800,
        fill:"forwards",
        easing:"ease-out"
    });

    createSparkles();

    setTimeout(()=>{
        thanksBtn.style.display="inline-block";

        thanksBtn.animate([
            {opacity:0,transform:"translateY(40px)"},
            {opacity:1,transform:"translateY(0)"}
        ],{
            duration:1200,
            fill:"forwards"
        });

    },1200);

    startFireworks();

}

/* ---------- Sparkles ---------- */

function createSparkles(){

    for(let i=0;i<80;i++){

        let s=document.createElement("div");

        s.className="sparkle";

        s.style.left=(40+Math.random()*20)+"%";

        s.style.top=(30+Math.random()*20)+"%";

        s.style.animationDelay=(Math.random()*2)+"s";

        document.body.appendChild(s);

        setTimeout(()=>{
            s.remove();
        },4000);

    }

}

/* ---------- Fireworks ---------- */

const canvas=document.getElementById("fireworks");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

window.onresize=()=>{

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

};

let particles=[];

function explode(){

    let x=Math.random()*canvas.width;
    let y=Math.random()*canvas.height*0.5;

    for(let i=0;i<140;i++){

        let angle=Math.random()*Math.PI*2;
        let speed=Math.random()*7+2;

        particles.push({

            x:x,
            y:y,

            dx:Math.cos(angle)*speed,

            dy:Math.sin(angle)*speed,

            life:100,

            color:`hsl(${Math.random()*360},100%,65%)`

        });

    }

}

function drawFireworks(){

ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach((p,index)=>{

p.x+=p.dx;

p.y+=p.dy;

p.dx*=0.985;

p.dy*=0.985;

p.life--;

ctx.beginPath();

ctx.arc(p.x,p.y,2.5,0,Math.PI*2);

ctx.fillStyle=p.color;

ctx.shadowBlur=18;

ctx.shadowColor=p.color;

ctx.fill();

if(p.life<=0){

particles.splice(index,1);

}

});

requestAnimationFrame(drawFireworks);

}

drawFireworks();

function startFireworks(){

explode();

setInterval(explode,1200);

}

/* ---------- Thank You Button ---------- */

thanksBtn.onclick=function(){

alert(
"❤️ Thank You For Reading ❤️\n\nNo matter what your answer is,\nI will always respect your feelings.\n\nI wish you happiness. 🌹"
);

};

}

}
