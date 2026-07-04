/* ==========================
   script.js
   Premium Romantic Website
========================== */

// ===== Night Sky =====
const stars = document.getElementById("stars");

for (let i = 0; i < 220; i++) {
    let star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    stars.appendChild(star);
}

// ===== Rose Petals =====
const petals = document.getElementById("petals");

for (let i = 0; i < 30; i++) {
    let petal = document.createElement("div");
    petal.className = "petal";
    petal.style.left = Math.random() * 100 + "%";
    petal.style.animationDuration = (8 + Math.random() * 8) + "s";
    petal.style.animationDelay = Math.random() * 8 + "s";
    petals.appendChild(petal);
}

// ===== Love Letter =====
const message = `Hi Iflah ❤️

I made this little surprise because
I wanted to be honest with you.

You once told me that
you don't have an interest in love,
and I truly respect your feelings.

I'm not here to force you
or make you uncomfortable.

I only wanted you to know
that you became someone
very special in my life.

Your smile...
your kindness...
and simply being yourself
made my days brighter.

I don't expect an answer.

I only hope this little website
makes you smile.

No matter what happens,

Thank you for reading my heart.

— Amjad ❤️`;

let index = 0;

function startLetter() {

    document.getElementById("openBtn").style.display = "none";

    const music = document.getElementById("bgMusic");
    music.play().catch(() => {});

    typeWriter();
}

function typeWriter() {

    if (index < message.length) {

        document.getElementById("letter").innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter, 40);

    } else {

        document.getElementById("ring").style.display = "block";

        document.getElementById("thanksBtn").style.display = "inline-block";

        startFireworks();

    }
}

// ===== Fireworks =====
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let fireworks = [];

function createFirework() {

    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height / 2;

    for (let i = 0; i < 80; i++) {

        fireworks.push({

            x,
            y,

            dx: Math.cos(i) * (Math.random() * 5),

            dy: Math.sin(i) * (Math.random() * 5),

            life: 100

        });

    }

}

function animateFireworks() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    fireworks.forEach((p, i) => {

        p.x += p.dx;
        p.y += p.dy;

        p.life--;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);

        ctx.fillStyle =
            `hsl(${Math.random() * 360},100%,60%)`;

        ctx.fill();

        if (p.life <= 0) fireworks.splice(i, 1);

    });

    requestAnimationFrame(animateFireworks);

}

animateFireworks();

function startFireworks() {

    createFirework();

    setInterval(createFirework, 1200);

}

// ===== Thank You Button =====
document.getElementById("thanksBtn").onclick = function () {

    alert("Thank you for reading. ❤️\n\nNo matter what your answer is, I respect your feelings and wish you happiness.");

};
