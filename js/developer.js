document.addEventListener("DOMContentLoaded", () => {
    
    // ==============================================
    // 1. THUNDER ENGINE (Ported from Index)
    // ==============================================
    const canvas = document.getElementById('storm-canvas');
    const ctx = canvas.getContext('2d', { alpha: false });
    const flashOverlay = document.getElementById('flash-overlay');
    
    // Target the Header on the Developer page for the glitch effect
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
            this.maxLife = 12; // Life of the bolt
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
            ctx.shadowColor = "rgba(6, 182, 212, 0.9)"; // Cyan Glow
            
            for(let seg of this.segments) {
                ctx.moveTo(seg.x, seg.y);
                ctx.lineTo(seg.nextX, seg.nextY);
            }
            ctx.stroke();
        }
    }

    const triggerFlash = () => {
        // 1. Flash the screen white
        if(flashOverlay) {
            flashOverlay.style.opacity = "0.2"; 
            setTimeout(() => { 
                flashOverlay.style.opacity = "0"; 
            }, 120);
        }

        // 2. Glitch the Title Text (SYSTEM ARCHITECTS)
        // We removed the logoContainer check because this page doesn't have the logo
        if(heroText) {
            heroText.style.transform = `translate(${Math.random()*4 - 2}px, ${Math.random()*4 - 2}px)`;
            heroText.style.textShadow = `${Math.random()*4 - 2}px ${Math.random()*4 - 2}px 0px rgba(0, 255, 255, 0.7)`;
            
            setTimeout(() => {
                heroText.style.transform = "none";
                heroText.style.textShadow = "none";
            }, 100);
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
        // Random time between 0.8s and 1.5s
        const delay = Math.random() * 700 + 800; 
        setTimeout(() => {
            bolts.push(new Bolt());
            triggerFlash();
            
            // 30% chance of a double strike (makes it feel real)
            if(Math.random() < 0.3) {
                setTimeout(() => { bolts.push(new Bolt()); }, 100);
            }
            scheduleNextStrike();
        }, delay);
    };

    // Start Thunder
    loop();
    scheduleNextStrike();


    // ==============================================
    // 2. HACKER TEXT DECODE (For Names)
    // ==============================================
    const letters = "ABCDEFGHIJKL";

    document.querySelectorAll(".dev-card").forEach(card => {
        const nameElement = card.querySelector(".hacker-text");
        // Safety check: if no name element, skip
        if(!nameElement) return;

        const originalName = nameElement.dataset.value;
        let interval = null;

        card.addEventListener("mouseenter", () => {
            let iteration = 0;
            clearInterval(interval);

            interval = setInterval(() => {
                nameElement.innerText = originalName
                    .split("")
                    .map((letter, index) => {
                        if(index < iteration) {
                            return originalName[index];
                        }
                        return letters[Math.floor(Math.random() * letters.length)];
                    })
                    .join("");

                if(iteration >= originalName.length) { 
                    clearInterval(interval);
                }
                
                // Speed of decoding (higher denominator = slower)
                iteration += 1 / 2; 
            }, 30);
        });
    });

});