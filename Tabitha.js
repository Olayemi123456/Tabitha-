(function() {
    // ──────────────────────────────────
    // FLOATING HEARTS
    // ──────────────────────────────────
    const heartsContainer = document.getElementById('hearts-container');
    const heartEmojis = ['💕', '💖', '💗', '💓', '🩷', '💝', '🌸', '✨', '🕊️', '💐'];
    const totalHearts = 22;

    function createHeart() {
        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 95 + '%';
        heart.style.fontSize = (1 + Math.random() * 2.2) + 'rem';
        heart.style.animationDuration = (16 + Math.random() * 28) + 's';
        heart.style.animationDelay = Math.random() * 20 + 's';
        heart.style.opacity = (0.25 + Math.random() * 0.35);
        heartsContainer.appendChild(heart);

        const totalDuration = parseFloat(heart.style.animationDuration) + parseFloat(heart.style.animationDelay);
        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
                createHeart();
            }
        }, totalDuration * 1000 + 500);
    }

    for (let i = 0; i < totalHearts; i++) {
        setTimeout(() => createHeart(), i * 400);
    }

    // ──────────────────────────────────
    // INTERSECTION OBSERVER — scroll reveals
    // ──────────────────────────────────
    const sections = document.querySelectorAll('section');
    const observerOptions = { threshold: 0.18, rootMargin: '0px 0px -40px 0px' };
    let typingDone = false;
    let typingIndex = 0;
    let typingTimeout;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('visible')) {
                entry.target.classList.add('visible');
                if (entry.target.id === 'apology-section' && !typingDone) {
                    startTyping();
                }
            }
        });
    }, observerOptions);

    sections.forEach(s => observer.observe(s));
    document.getElementById('landing').classList.add('visible');

    // ──────────────────────────────────
    // TYPING ANIMATION
    // ──────────────────────────────────
    const typingTextEl = document.getElementById('typing-text');
    const fullApologyText = `Tabitha,

I want you to know — from the deepest part of my heart — that I never, ever ignored you on purpose. Life got overwhelming and I pulled away when I shouldn't have. But not a single day passed without me thinking of you.

You are one of the most important people in my life, and the fact that I left your messages unanswered weighs on me heavily. I regret it more than I can express.

I miss talking to you. I miss us. I miss the ease of our conversations and the warmth you always bring.

You deserve so much better than silence. And I'm truly, deeply sorry. 💔`;

    function startTyping() {
        if (typingDone) return;
        typingTextEl.innerHTML = '';
        typingIndex = 0;
        typeNextChar();
    }

    function typeNextChar() {
        if (typingIndex < fullApologyText.length) {
            const char = fullApologyText[typingIndex];
            const span = document.createElement('span');
            span.textContent = char === '\n' ? '' : char;
            if (char === '\n') {
                typingTextEl.appendChild(document.createElement('br'));
            } else {
                typingTextEl.appendChild(span);
            }
            typingIndex++;
            const delay = char === '.' || char === '?' || char === '!' ? 180 :
                char === ',' ? 100 :
                char === '\n' ? 250 :
                28 + Math.random() * 22;
            typingTimeout = setTimeout(typeNextChar, delay);
        } else {
            const cursor = document.createElement('span');
            cursor.classList.add('cursor');
            typingTextEl.appendChild(cursor);
            typingDone = true;
        }
    }

    // Check if apology section is already visible on load
    setTimeout(() => {
        const apologySection = document.getElementById('apology-section');
        const rect = apologySection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0 && !typingDone) {
            startTyping();
        }
    }, 800);

    // ──────────────────────────────────
    // LIGHTBOX
    // ──────────────────────────────────
    const lightbox = document.getElementById('lightbox');
    const lbEmoji = document.getElementById('lbEmoji');
    const lbCaption = document.getElementById('lbCaption');
    const lbClose = document.getElementById('lbClose');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const caption = item.getAttribute('data-caption') || 'Moments I cherish';
            const emoji = item.getAttribute('data-emoji') || '💫';
            lbEmoji.textContent = emoji;
            lbCaption.textContent = caption;
            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
    });

    // ──────────────────────────────────
    // SMILE BUTTON
    // ──────────────────────────────────
    const btnSmile = document.getElementById('btnSmile');
    const smileMessages = document.getElementById('smile-messages');
    const sweetMessages = [
        'Your smile is literally the best thing ever. 😍',
        'I knew it! Your happiness means the world to me. 🌸',
        'Seeing you smile — even in my imagination — makes my day. ☀️',
        'That smile is proof of how beautiful your soul is. 💖',
        'You just made the whole website glow brighter! ✨',
        'I wish I could see that smile in person right now. 💕',
        'Never stop smiling, Tabitha. The world needs it. 🌷',
    ];
    let smileClickCount = 0;

    btnSmile.addEventListener('click', () => {
        smileClickCount++;
        const msg = sweetMessages[smileClickCount % sweetMessages.length];
        smileMessages.textContent = msg;
        smileMessages.style.opacity = '0';
        smileMessages.style.transform = 'translateY(10px)';
        requestAnimationFrame(() => {
            smileMessages.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            smileMessages.style.opacity = '1';
            smileMessages.style.transform = 'translateY(0)';
        });
        spawnMiniConfetti(btnSmile);
        btnSmile.style.transform = 'scale(1.08)';
        setTimeout(() => { btnSmile.style.transform = ''; }, 200);
    });

    // ──────────────────────────────────
    // COMPLIMENT GENERATOR
    // ──────────────────────────────────
    const btnCompliment = document.getElementById('btnCompliment');
    const complimentDisplay = document.getElementById('compliment-display');
    const compliments = [
        "You're genuinely amazing, Tabitha. 💫",
        "You deserve all the happiness in the world. 🌍",
        "Your heart is one of the kindest I've ever known. 💝",
        "You light up every room you walk into. ✨",
        "You're stronger than you realize. 💪",
        "The world is better because you're in it. 🌷",
        "You have a beautiful soul — truly. 🕊️",
        "Anyone who knows you is incredibly lucky. 🍀",
        "You're unforgettable in the best way. 💖",
        "Your friendship is a treasure I'll always cherish. 💎",
    ];
    let complimentIndex = 0;

    btnCompliment.addEventListener('click', () => {
        const comp = compliments[complimentIndex % compliments.length];
        complimentIndex++;
        complimentDisplay.textContent = comp;
        complimentDisplay.style.opacity = '0';
        complimentDisplay.style.transform = 'translateY(10px)';
        requestAnimationFrame(() => {
            complimentDisplay.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            complimentDisplay.style.opacity = '1';
            complimentDisplay.style.transform = 'translateY(0)';
        });
        spawnMiniConfetti(btnCompliment);
    });

    // ──────────────────────────────────
    // MINI CONFETTI
    // ──────────────────────────────────
    function spawnMiniConfetti(sourceEl) {
        const rect = sourceEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const colors = ['#FFB3BA', '#FFC3D7', '#FFD1DC', '#E8D5F5', '#D5E8F5', '#FFE0E8', '#FFD700', '#FFB6C1'];
        for (let i = 0; i < 45; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                left: ${cx}px;
                top: ${cy}px;
                width: ${6 + Math.random() * 10}px;
                height: ${6 + Math.random() * 10}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
                pointer-events: none;
                z-index: 350;
                transition: all ${0.7 + Math.random() * 0.9}s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                opacity: 1;
            `;
            document.body.appendChild(particle);
            const angle = Math.random() * Math.PI * 2;
            const distance = 60 + Math.random() * 140;
            const dx = Math.cos(angle) * distance;
            const dy = Math.sin(angle) * distance - 50 - Math.random() * 80;
            requestAnimationFrame(() => {
                particle.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.random() * 720}deg) scale(${0.3 + Math.random() * 0.8})`;
                particle.style.opacity = '0';
            });
            setTimeout(() => particle.remove(), 1800);
        }
    }

    // ──────────────────────────────────
    // FORGIVENESS BUTTON & BIG CONFETTI
    // ──────────────────────────────────
    const btnForgive = document.getElementById('btnForgive');
    const forgiveResponse = document.getElementById('forgive-response');
    const confettiCanvas = document.getElementById('confetti-canvas');
    const ctx = confettiCanvas.getContext('2d');
    let confettiParticles = [];
    let confettiAnimating = false;
    let confettiRAF;

    function resizeCanvas() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    btnForgive.addEventListener('click', () => {
        forgiveResponse.textContent = 'Thank you for being patient with me ❤️';
        forgiveResponse.style.opacity = '0';
        forgiveResponse.style.transform = 'scale(0.8)';
        requestAnimationFrame(() => {
            forgiveResponse.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            forgiveResponse.style.opacity = '1';
            forgiveResponse.style.transform = 'scale(1)';
        });
        launchBigConfetti();
        btnForgive.style.transform = 'scale(0.9)';
        setTimeout(() => { btnForgive.style.transform = ''; }, 300);
    });

    function launchBigConfetti() {
        const colors = [
            '#FFB3BA', '#FFC3D7', '#FFD1DC', '#E8D5F5', '#D5E8F5',
            '#FFE0E8', '#FFD700', '#FFB6C1', '#FF9AA2', '#C7CEEA',
            '#FFDAC1', '#B5EAD7', '#F8B8C8', '#E0BBE4', '#FDE0EC',
        ];
        confettiParticles = [];
        const cx = confettiCanvas.width / 2;
        const cy = confettiCanvas.height * 0.55;
        for (let i = 0; i < 220; i++) {
            confettiParticles.push({
                x: cx,
                y: cy,
                vx: (Math.random() - 0.5) * 18,
                vy: -Math.random() * 16 - 6,
                size: 5 + Math.random() * 14,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotSpeed: (Math.random() - 0.5) * 18,
                life: 1,
                decay: 0.004 + Math.random() * 0.012,
                gravity: 0.25 + Math.random() * 0.4,
                shape: Math.random() > 0.5 ? 'rect' : 'circle',
            });
        }
        if (!confettiAnimating) {
            confettiAnimating = true;
            animateConfetti();
        }
    }

    function animateConfetti() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        let allDead = true;
        confettiParticles.forEach(p => {
            if (p.life <= 0) return;
            allDead = false;
            p.x += p.vx;
            p.vy += p.gravity;
            p.y += p.vy;
            p.vx *= 0.995;
            p.rotation += p.rotSpeed;
            p.life -= p.decay;
            if (p.life < 0) p.life = 0;
            ctx.save();
            ctx.globalAlpha = p.life;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            if (p.shape === 'circle') {
                ctx.beginPath();
                ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
            }
            ctx.restore();
        });
        if (allDead && confettiParticles.length > 0) {
            confettiAnimating = false;
            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            confettiParticles = [];
            return;
        }
        if (confettiAnimating) {
            confettiRAF = requestAnimationFrame(animateConfetti);
        }
    }

    // ──────────────────────────────────
    // SPECIAL MESSAGE POPUP (auto after 22s)
    // ──────────────────────────────────
    const specialModal = document.getElementById('special-modal');
    const modalClose = document.getElementById('modalClose');
    let specialModalShown = false;

    setTimeout(() => {
        if (!specialModalShown) {
            specialModal.classList.add('active');
            specialModal.setAttribute('aria-hidden', 'false');
            specialModalShown = true;
            document.body.style.overflow = 'hidden';
        }
    }, 22000);

    function closeSpecialModal() {
        specialModal.classList.remove('active');
        specialModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeSpecialModal);
    specialModal.addEventListener('click', (e) => {
        if (e.target === specialModal) closeSpecialModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && specialModal.classList.contains('active')) closeSpecialModal();
    });

    // ──────────────────────────────────
    // MUSIC TOGGLE (Web Audio soft ambient)
    // ──────────────────────────────────
    const musicToggle = document.getElementById('musicToggle');
    const btnMusicFooter = document.getElementById('btnMusicFooter');
    let audioCtx = null;
    let musicPlaying = false;
    let masterGain = null;
    let oscillators = [];

    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            masterGain = audioCtx.createGain();
            masterGain.gain.value = 0;
            masterGain.connect(audioCtx.destination);
            const frequencies = [261.63, 329.63, 392.0, 493.88];
            frequencies.forEach((freq, i) => {
                const osc = audioCtx.createOscillator();
                const gainNode = audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.value = freq;
                osc.detune.value = (i - 1.5) * 3;
                gainNode.gain.value = 0.018;
                osc.connect(gainNode);
                gainNode.connect(masterGain);
                osc.start();
                oscillators.push({ osc, gainNode });
            });
        }
    }

    function startMusic() {
        initAudio();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        masterGain.gain.setTargetAtTime(0.035, audioCtx.currentTime, 0.8);
        musicPlaying = true;
        musicToggle.textContent = '🎵';
        musicToggle.classList.add('active');
        musicToggle.setAttribute('aria-label', 'Mute music');
    }

    function stopMusic() {
        if (masterGain && audioCtx) {
            masterGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.5);
        }
        musicPlaying = false;
        musicToggle.textContent = '🔇';
        musicToggle.classList.remove('active');
        musicToggle.setAttribute('aria-label', 'Play soft music');
    }

    function toggleMusic() {
        initAudio();
        musicPlaying ? stopMusic() : startMusic();
    }

    musicToggle.addEventListener('click', toggleMusic);
    btnMusicFooter.addEventListener('click', toggleMusic);

    // ──────────────────────────────────
    // REPLAY ANIMATIONS
    // ──────────────────────────────────
    const btnReplay = document.getElementById('btnReplay');
    btnReplay.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        typingDone = false;
        typingIndex = 0;
        if (typingTimeout) clearTimeout(typingTimeout);
        typingTextEl.innerHTML = '<span style="color:#B090A0;">(Scrolling back up... the message will retype when you reach it ✨)</span>';
        forgiveResponse.textContent = '';
        forgiveResponse.style.opacity = '1';
        forgiveResponse.style.transform = 'scale(1)';
        smileMessages.textContent = '';
        complimentDisplay.textContent = '';
        sections.forEach(s => {
            if (s.id !== 'landing') s.classList.remove('visible');
        });
        setTimeout(() => {
            sections.forEach(s => {
                if (s.id !== 'landing') {
                    const rect = s.getBoundingClientRect();
                    if (rect.top < window.innerHeight && rect.bottom > 0 && !s.classList.contains('visible')) {
                        s.classList.add('visible');
                        if (s.id === 'apology-section' && !typingDone) startTyping();
                    }
                }
            });
        }, 1200);
    });

    // ──────────────────────────────────
    // SCROLL TO TOP
    // ──────────────────────────────────
    document.getElementById('btnScrollTop').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Keyboard shortcut for music (Ctrl+M)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'm' && e.ctrlKey) {
            e.preventDefault();
            toggleMusic();
        }
    });

    // ──────────────────────────────────
    // INITIAL LOG
    // ──────────────────────────────────
    console.log('💕 Welcome, Tabitha. This whole page was made for you.');
    console.log('🌸 Every animation, every word, every heart — all of it is meant to show you how much you matter.');
    console.log('💫 Tip: Press Ctrl+M to toggle music, or click the 🎵 button in the top-right corner.');
    console.log('✨ With love and sincerity — thank you for being you.');

    document.getElementById('landing').classList.add('visible');
    setTimeout(() => {
        sections.forEach(s => {
            if (s.id === 'landing') return;
            const rect = s.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0 && !s.classList.contains('visible')) {
                s.classList.add('visible');
                if (s.id === 'apology-section' && !typingDone) startTyping();
            }
        });
    }, 600);
})();

