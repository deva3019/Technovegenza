document.addEventListener("DOMContentLoaded", () => {
    
    // ==============================================
    // 1. SOUND ENGINE (PLAY ONCE)
    // ==============================================
    const audio = document.getElementById('landing-audio');
    let hasPlayed = false;

    const playThunder = () => {
        if (hasPlayed) return;
        
        // Attempt to play
        const playPromise = audio.play();

        if (playPromise !== undefined) {
            playPromise.then(() => {
                hasPlayed = true;
                // Optional: Fade out after 5 seconds if audio is long
                // setTimeout(() => { fadeOutAudio(audio); }, 5000); 
            }).catch(error => {
                // Auto-play was prevented.
                // We wait for the FIRST user interaction to play it.
                console.log("Autoplay prevented. Waiting for user interaction.");
                document.addEventListener('click', () => {
                    if(!hasPlayed) {
                        audio.play();
                        hasPlayed = true;
                    }
                }, { once: true }); // 'once: true' removes listener after execution
            });
        }
    };

    // Try to play immediately on load
    playThunder();


    // ==============================================
    // 2. COUNTDOWN
    // ==============================================
    const targetDate = new Date("Feb 27, 2026 09:00:00").getTime();
    
    function updateTimer() {
        const now = new Date().getTime();
        const dist = targetDate - now;
        if (dist < 0) return;

        const days = Math.floor(dist / (1000 * 60 * 60 * 24));
        const hours = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((dist % (1000 * 60)) / 1000);

        const elDays = document.getElementById("days");
        if(elDays) {
            elDays.innerText = days < 10 ? "0" + days : days;
            document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
            document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
            document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
        }
    }
    setInterval(updateTimer, 1000);
    updateTimer();

    // ==============================================
    // 3. THUNDER VISUAL ENGINE
    // ==============================================
    const canvas = document.getElementById('storm-canvas');
    const ctx = canvas.getContext('2d', { alpha: false });
    const flashOverlay = document.getElementById('flash-overlay');
    
    // TARGET BOTH LOGO AND TEXT FOR GLITCH
    const logoContainer = document.getElementById('hero-logo-container');
    const heroText = document.querySelector('h1'); 

    let w, h;
    let bolts = [];

    const resize = () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Bolt {
        constructor() {
            this.segments = [];
            this.life = 0;
            this.maxLife = 12;
            this.alpha = 1;
            let x = Math.random() * w;
            let y = 0;
            while(y < h) {
                let nextX = x + (Math.random() - 0.5) * 160; 
                let nextY = y + Math.random() * 50 + 30;
                this.segments.push({x, y, nextX, nextY});
                x = nextX;
                y = nextY;
            }
        }
        draw() {
            this.life++;
            this.alpha = 1 - (this.life / this.maxLife);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(200, 230, 255, ${this.alpha})`;
            ctx.lineWidth = 2.5;
            ctx.shadowBlur = 30;
            ctx.shadowColor = "rgba(6, 182, 212, 0.9)";
            for(let seg of this.segments) {
                ctx.moveTo(seg.x, seg.y);
                ctx.lineTo(seg.nextX, seg.nextY);
            }
            ctx.stroke();
        }
    }

    const triggerFlash = () => {
        // Flash Screen
        if(flashOverlay) {
            flashOverlay.style.opacity = "0.2"; 
            
            // Glitch Effects
            if(logoContainer) logoContainer.classList.add('glitch-active');
            if(heroText) heroText.classList.add('glitch-active');
            
            setTimeout(() => { 
                flashOverlay.style.opacity = "0"; 
                if(logoContainer) logoContainer.classList.remove('glitch-active');
                if(heroText) heroText.classList.remove('glitch-active');
            }, 120);
        }
    };

    const loop = () => {
        ctx.clearRect(0, 0, w, h);
        for (let i = bolts.length - 1; i >= 0; i--) {
            bolts[i].draw();
            if (bolts[i].life > bolts[i].maxLife) bolts.splice(i, 1);
        }
        requestAnimationFrame(loop);
    };

    const scheduleNextStrike = () => {
        const delay = Math.random() * 700 + 800;
        setTimeout(() => {
            bolts.push(new Bolt());
            triggerFlash();
            if(Math.random() < 0.3) {
                setTimeout(() => { bolts.push(new Bolt()); }, 100);
            }
            scheduleNextStrike();
        }, delay);
    };

    loop();
    scheduleNextStrike();
});