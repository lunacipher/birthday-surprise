const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

let W, H;
let particles = [];
let sparks = [];

function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}

resize();
window.addEventListener('resize', resize);

// GRIMCAT E ARTA

for (let i = 0; i < 90; i++) {
    particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        size: Math.random() * 2.5 + 0.5,
        speed: Math.random() * 0.4 + 0.1,
        phase: Math.random() * Math.PI * 2
    });
}

function animate() {

    ctx.clearRect(0, 0, W, H);

    particles.forEach(p => {

        p.y -= p.speed;
        p.x += Math.sin(p.phase) * 0.2;
        p.phase += 0.015;

        if (p.y < -20) {
            p.y = H + 20;
            p.x = Math.random() * W;
        }

        const alpha = 0.3 + 
            (Math.sin(p.phase) + 1) * 0.3;

        ctx.beginPath();
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#ffd45c';

        ctx.fillStyle = 'rgba(255, 220, 110, ' + alpha +  ')';

        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

    });

    // GRIMCAT QE DALIN NGA DHURATA

    sparks.forEach(s => {

        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.035;
        s.life -= 0.008;
        s.rotation += 0.02;

        if (s.life <= 0) return;

        ctx.save();

        ctx.translate(s.x, s.y);
        ctx.rotate(s.rotation);
        ctx.globalAlpha = s.life;

        ctx.shadowBlur = 18;
        ctx.shadowColor = s.color;
        ctx.fillStyle = s.color;

        ctx.font = s.size + 'px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(s.symbol, 0, 0);

        ctx.restore();

    });

    sparks = sparks.filter(s => s.life > 0);

    ctx.shadowBlur = 0;

    requestAnimationFrame(animate);
}

animate();

// HAPJA E DHURATES

const gift = document.getElementById('gift');

let opened = false;

gift.addEventListener('click', () => {

    if (opened) return;
    opened = true;

    gift.classList.add('opened');

    const rect = gift.getBoundingClientRect();

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const symbols = ['♥️', '✦', '✧', '★', '✿'];

    const colors = [
        '#ff4f91',
        '#ff91bd',
        '#ffd76a',
        '#fff2ba',
        '#ffffff'
    ];

    for (let i = 0; i < 100; i++) {

        sparks.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 9,
            vy: -Math.random() * 9 - 1,
            size: Math.random() * 18 + 8,
            life: 1,
            rotation: Math.random() * 6,
            symbol: symbols[
                Math.floor(Math.random() * symbols.length)
            ],
            color: colors[
                Math.floor(Math.random() * colors.length)
            ]
        });

    }

});
// KALIMI NGA DHURATA TE PIN-I

function showScreen(id) {

    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    document.getElementById(id).classList.add('active');
}

gift.addEventListener('click', () => {

    setTimeout(() => {
        showScreen('pin-screen');
    }, 2500);

}, { once: true });


// ORA AKTUALE

function updateClock() {

    const now = new Date();

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    document.getElementById('clock').textContent =
        hours + ':' + minutes;
}

updateClock();

setInterval(updateClock, 1000);


// KODI SEKRET

const secretPin = '0511';

let enteredPin = '';
let checkingPin = false;

const dots = document.querySelectorAll('#pin-dots span');
const pinMessage = document.getElementById('pin-message');

function updateDots() {

    dots.forEach((dot, index) => {

        dot.classList.toggle(
            'filled',
            index < enteredPin.length
        );

    });
}

document.querySelectorAll('#keypad button').forEach(button => {

    button.addEventListener('click', () => {

        if (checkingPin) return;

        const key = button.dataset.key;

        pinMessage.textContent = '';

        if (key === 'delete') {

            enteredPin = enteredPin.slice(0, -1);

        } else if (enteredPin.length < 4) {

            enteredPin += key;

        }

        updateDots();

        if (enteredPin.length === 4) {

            checkingPin = true;

            setTimeout(checkPin, 300);

        }

    });

});

function checkPin() {

    if (enteredPin === secretPin) {

        pinMessage.textContent = 'Unlocked! ✨';
        pinMessage.style.color = '#ffe39a';

        document.querySelector('.lock-icon').textContent = '🔓';
setTimeout(() => {
    showScreen('curtain-screen');
}, 1200);
    } else {

        pinMessage.textContent = 'Wrong code. Try again!';
        pinMessage.style.color = '#ff639e';

        setTimeout(() => {

            enteredPin = '';
            updateDots();
            checkingPin = false;

        }, 700);

    }
}// HAPJA E PERDEVE TE TEATRIT

const openCurtain = document.getElementById('open-curtain');

const curtainStage = document.querySelector('.curtain-stage');

openCurtain.addEventListener('click', () => {

    curtainStage.classList.add('open');

}, { once: true });
// KALIMI TE TORTA

document.getElementById('continue-btn')
    .addEventListener('click', () => {

        showScreen('cake-screen');

    });


// DATA E LINDJES - SHEMBULL

const birthDate = new Date(1993, 11, 30, 0, 0, 0);


// NUMERUESI I MOSHES

function updateBirthdayCounter() {

    const now = new Date();

    let years = now.getFullYear() -
        birthDate.getFullYear();

    let anniversary = new Date(birthDate);

    anniversary.setFullYear(
        birthDate.getFullYear() + years
    );

    if (anniversary > now) {

        years--;

        anniversary.setFullYear(
            birthDate.getFullYear() + years
        );

    }

    let remaining = Math.max(
        0,
        now.getTime() - anniversary.getTime()
    );

    const days = Math.floor(
        remaining / 86400000
    );

    remaining %= 86400000;

    const hours = Math.floor(
        remaining / 3600000
    );

    remaining %= 3600000;

    const minutes = Math.floor(
        remaining / 60000
    );

    const seconds = Math.floor(
        (remaining % 60000) / 1000
    );

    document.getElementById('years').textContent =
        years;

    document.getElementById('days').textContent =
        days;

    document.getElementById('hours').textContent =
        String(hours).padStart(2, '0');

    document.getElementById('minutes').textContent =
        String(minutes).padStart(2, '0');

    document.getElementById('seconds').textContent =
        String(seconds).padStart(2, '0');

}

updateBirthdayCounter();

setInterval(updateBirthdayCounter, 1000);


// FIKJA E QIRINJVE

const birthdayCake = document.querySelector('.cake');

const blowButton = document.getElementById('blow-candles');

let candlesBlown = false;

function blowCandles() {

    if (candlesBlown) return;

    candlesBlown = true;

    birthdayCake.classList.add('blown');

    document.getElementById('wish-text').textContent =
        'May all your wishes come true! ✨';

    blowButton.style.display = 'none';

    birthdayConfetti();

    setTimeout(() => {

        document.getElementById('cake-next')
            .style.display = 'inline-block';

    }, 2000);

}

blowButton.addEventListener('click', blowCandles);


// KONFETI

function birthdayConfetti() {

    const rect = birthdayCake.getBoundingClientRect();

    const colors = [
        '#ff639e',
        '#ffe39a',
        '#ffffff',
        '#ffb5d5',
        '#e7b64e'
    ];

    const symbols = [
        '♥️', '★', '✦', '✧', '●'
    ];

    for (let i = 0; i < 180; i++) {

        sparks.push({

            x: rect.left + rect.width / 2,

            y: rect.top + 40,

            vx: (Math.random() - 0.5) * 14,

            vy: -Math.random() * 12 - 2,

            size: Math.random() * 15 + 5,

            life: 1,

            rotation: Math.random() * 6,

            color: colors[
                Math.floor(
                    Math.random() * colors.length
                )
            ],

            symbol: symbols[
                Math.floor(
                    Math.random() * symbols.length
                )
            ]

        });

    }

}
// PHOTO SURPRISE

const photoScreen = document.getElementById("photoScreen");

document.getElementById("cake-next").addEventListener("click", () => {

    document.getElementById("cake-screen").style.display = "none";

    photoScreen.style.display = "flex";

});
// LETTER SURPRISE

const letterScreen = document.getElementById("letterScreen");
const envelope = document.getElementById("envelope");
const letterText = document.getElementById("letterText");

document.getElementById("photoNext").addEventListener("click", () => {

    photoScreen.style.display = "none";
    letterScreen.style.display = "flex";

});

const birthdayMessage = "May this new chapter bring you endless happiness, beautiful memories, and everything your heart wishes for. Happy Birthday!";

let letterOpened = false;

envelope.addEventListener("click", () => {

    if (letterOpened) return;

    letterOpened = true;

    envelope.classList.add("open");

    document.getElementById("letterHint").textContent = "Especially for you... ✨";

    setTimeout(() => {

        let i = 0;

       function typeLetter() {

    if (i < birthdayMessage.length) {

        letterText.textContent += birthdayMessage.charAt(i);

        i++;

        setTimeout(typeLetter, 45);

    } else {

        setTimeout(() => {

            const hint = document.getElementById("letterHint");

            const button = document.createElement("button");

            button.id = "openButterfly";
            button.textContent = "One more thing... ✨";

            hint.textContent = "";
            hint.appendChild(button);

            button.onclick = () => {
                button.disabled = true;
                startButterflyFinale();
            };

        }, 1500);
    }
}

        typeLetter();

    }, 2200);

});
/* BUTTERFLY FINALE */

function startButterflyFinale() {

    const finale = document.getElementById("butterflyFinale");
    const canvas = document.getElementById("butterflyCanvas");
    const ctx = canvas.getContext("2d");

    finale.hidden = false;

    requestAnimationFrame(() => {
        finale.classList.add("active");
    });

    let w, h, scale;
    const particles = [];
    const stars = [];
    const trail = []; 
    const startTime = performance.now();

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
        scale = Math.min(w, h) * 0.075;
    }

    resize();
    window.addEventListener("resize", resize);

    // YJET NË SFOND

    for (let i = 0; i < 150; i++) {
        stars.push({
            x: Math.random(),
            y: Math.random(),
            size: Math.random() * 1.8 + 0.3,
            phase: Math.random() * Math.PI * 2
        });
    }

    // GRIMCAT E FLUTURËS

for (let i = 0; i < 2500; i++) {

    const side = Math.random() < 0.5 ? -1 : 1;
    const part = Math.random();

    let bx, by, color;

    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random());

    if (part < 0.52) {

        // Krahet e siperm

        const u = Math.cos(a) * r * 1.9;
        const v = Math.sin(a) * r * 1.15;

        bx = side * (1.95 + u * 0.82 - v * 0.57);
        by = -1.45 - u * 0.57 - v * 0.82;

    } else if (part < 0.88) {

        // Krahet e poshtem

        const u = Math.cos(a) * r * 1.35;
        const v = Math.sin(a) * r * 0.95;

        bx = side * (1.25 + u * 0.8 - v * 0.6);
        by = 0.95 + u * 0.6 + v * 0.8;

    } else if (part < 0.97) {

        // Trupi

        bx = (Math.random() - 0.5) * 0.23;
        by = Math.random() * 3.2 - 1.65;

    } else {

        // Antenat

        const t = Math.random();

        bx = side * (0.08 + 0.85 * t * t);
        by = -1.5 - t * 1.2;
    }

    if (part >= 0.88 || r > 0.88) {

        color = "#e8b84b";

    } else {

        color = [
            "#e84c98",
            "#ff79b5",
            "#ff9dcc",
            "#c94eaa",
            "#ffc1df"
        ][Math.floor(Math.random() * 5)];
    }

    particles.push({

        bx: bx,
        by: by,

        sx: Math.random(),
        sy: Math.random(),

        size: Math.random() * 0.9 + 0.35,

        delay: Math.random() * 1800,

        phase: Math.random() * Math.PI * 2,

        color: color
    });
}

    // ANIMACIONI

    function animate(now) {

        const elapsed = now - startTime;
        const time = elapsed * 0.001;

        ctx.clearRect(0, 0, w, h);

        // Yjet që vezullojnë

        for (const star of stars) {

            ctx.globalAlpha =
                0.3 + 0.3 * Math.sin(time * 2 + star.phase);

            ctx.fillStyle = "#ffe6b0";

            ctx.beginPath();
            ctx.arc(
                star.x * w,
                star.y * h,
                star.size,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }

        // Lëvizja e krahëve

        const flap =
            0.55 + 0.45 * Math.cos(time * 2.8);

        const floatY = Math.sin(time * 0.7) * 10;
        // FLUTURIMI CINEMATIC

let flightX = 0;
let flightY = 0;
let zoom = 1;

if (time > 6 && time < 14) {

    const f = (time - 6) / 8;
    const smooth = Math.pow(Math.sin(Math.PI * f), 2);

    flightX =
        Math.sin(f * Math.PI * 2) * w * 0.22 * smooth;

    flightY =
        -Math.sin(f * Math.PI) * h * 0.12;

    zoom = 1 + smooth * 0.4;
}

        ctx.globalCompositeOperation = "lighter";
        // GJURMA MAGJIKE E FLUTURES

if (time > 6 && time < 14) {

    for (let j = 0; j < 3; j++) {

        trail.push({
            x: w / 2 + flightX + (Math.random() - 0.5) * 40,
            y: h * 0.39 + flightY + floatY + 30,
            vx: (Math.random() - 0.5) * 2,
            vy: Math.random() * 1.5 + 0.5,
            life: 1,
            size: Math.random() * 2 + 0.5,
            color: Math.random() < 0.5
                ? "#ffd700"
                : "#ff85bc"
        });
    }
}

for (let j = trail.length - 1; j >= 0; j--) {

    const p = trail[j];

    p.x += p.vx;
    p.y += p.vy;
    p.life -= 0.008;

    if (p.life <= 0) {
        trail.splice(j, 1);
        continue;
    }

    ctx.globalAlpha = p.life * 0.8;
    ctx.fillStyle = p.color;
    ctx.shadowBlur = 0;
    ctx.shadowColor = p.color;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
}

ctx.shadowBlur = 0;
ctx.globalAlpha = 1;

        for (const p of particles) {

            let progress = Math.max(
                0,
                Math.min(1, (elapsed - p.delay) / 3500)
            );

            progress = 1 - Math.pow(1 - progress, 3);

          const targetX =
    w / 2 + flightX + p.bx * scale * flap * zoom;

const targetY =
    h * 0.39 + flightY + p.by * scale * zoom + floatY;

            const x =
                p.sx * w * (1 - progress)
                + targetX * progress;

            const y =
                p.sy * h * (1 - progress)
                + targetY * progress;

            ctx.globalAlpha =
                0.55 + 0.45 * Math.sin(time * 3 + p.phase);

            ctx.fillStyle = p.color;

            ctx.beginPath();
            ctx.arc(x, y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);

    // SHFAQJA E DEDIKIMIT

    setTimeout(() => {
        document.getElementById("finalMessage")
            .classList.add("show");
    }, 6500);

    setTimeout(() => {
        document.getElementById("replaySurprise")
            .classList.add("show");
    }, 9000);

    document.getElementById("replaySurprise").onclick = () => {
        location.reload();
    };
}
const backgroundMusic = document.getElementById("backgroundMusic");

// MUZIKA NË SFOND

document.addEventListener("click", function () {

    const music = document.getElementById("backgroundMusic");

    if (music && music.paused) {
        music.volume = 0.35;
        music.play().catch(console.error);
    }

}, true);