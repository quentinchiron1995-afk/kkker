const pages = {
    sound: document.getElementById('page-sound'),
    home: document.getElementById('page-home'),
    rules: document.getElementById('page-rules'),
    menu: document.getElementById('page-menu'),
    game: document.getElementById('page-game')
};

const btnActivateSound = document.getElementById('btn-activate-sound');
const btnToggleSound = document.getElementById('btn-toggle-sound');
const btnPlay = document.getElementById('btn-play');
const btnRules = document.getElementById('btn-rules');
const btnEndGame = document.getElementById('btn-end-game');
const diffs = document.querySelectorAll('.diff');
const btnBacks = document.querySelectorAll('.btn-back');
const chronoEl = document.getElementById('chrono');

const music = document.getElementById('music');
let musicMuted = false;

let timerInterval = null;
let timeLeft = 0;

// --- Fonctions ---
function showPage(page){
    Object.values(pages).forEach(p => p.classList.remove('active'));
    page.classList.add('active');
    music.volume = page === pages.home ? 1 : 0.003;
}

function toggleMute(){
    musicMuted = !musicMuted;
    music.muted = musicMuted;
    btnToggleSound.textContent = musicMuted ? "🔇" : "🔊";
}

function startTimer(duration){
    clearInterval(timerInterval);
    timeLeft = duration;
    updateChrono();
    btnEndGame.style.display = 'none';

    timerInterval = setInterval(()=>{
        timeLeft--;
        updateChrono();
        if(timeLeft <= 0){
            clearInterval(timerInterval);
            chronoEl.textContent = '00:00';
            // Jouer le son "coups" à la fin
            const soundEnd = new Audio('coups.mp3');
            soundEnd.volume = 0.5;
            soundEnd.play();
            btnEndGame.style.display = 'block';
        }
    },1000);
}

function updateChrono(){
    const m = Math.floor(timeLeft/60);
    const s = timeLeft%60;
    chronoEl.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

// --- Événements ---
btnActivateSound.addEventListener('click', ()=>{
    music.play().catch(()=>{}); // déclenche même sur mobile
    showPage(pages.home);
});

btnToggleSound.addEventListener('click', toggleMute);
btnPlay.addEventListener('click', ()=>showPage(pages.menu));
btnRules.addEventListener('click', ()=>showPage(pages.rules));

btnBacks.forEach(b=>{
    b.addEventListener('click', ()=>{
        clearInterval(timerInterval);
        btnEndGame.style.display='none';
        showPage(pages.home);
    });
});

diffs.forEach(d=>{
    d.addEventListener('click', ()=>{
        startTimer(parseInt(d.dataset.sec));
        showPage(pages.game);
    });
});

btnEndGame.addEventListener('click', ()=>{
    showPage(pages.menu);
    btnEndGame.style.display='none';
});
