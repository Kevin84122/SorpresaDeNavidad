"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const welcome = document.getElementById("welcome");
    const experience = document.getElementById("experience");
    const startButton = document.getElementById("startButton");
    const music = document.getElementById("backgroundMusic");
    const musicToggle = document.getElementById("musicToggle");
    const particles = document.getElementById("particles");

    // Configuración inicial
    music.volume = 0.5;

    // Generar estrellas decorativas
    function createParticles() {

        for (let i = 0; i < 40; i++) {

            const star = document.createElement("span");

            star.className = "particle";
            star.textContent = Math.random() > 0.5 ? "✦" : "✧";

            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.fontSize = `${Math.random() * 15 + 5}px`;
            star.style.animationDuration = `${Math.random() * 4 + 2}s`;
            star.style.animationDelay = `${Math.random() * 5}s`;

            particles.appendChild(star);
        }
    }

    // Actualizar el botón de música
    function updateMusicButton() {

        musicToggle.textContent = music.paused ? "♫" : "Ⅱ";

        musicToggle.setAttribute(
            "aria-label",
            music.paused
                ? "Reproducir música"
                : "Pausar música"
        );
    }

    // Reproducir música
    async function playMusic() {

        try {
            await music.play();
        } catch (error) {
            console.warn("Música todavía no disponible.", error);
        }

        updateMusicButton();
    }

    // Comenzar experiencia
    startButton.addEventListener("click", () => {

        startButton.disabled = true;

        // Iniciar audio mediante interacción del usuario
        playMusic();

        welcome.classList.add("fade-out");

        setTimeout(() => {

            welcome.hidden = true;

            experience.hidden = false;
            experience.classList.add("fade-in");

            musicToggle.hidden = false;

            window.scrollTo(0, 0);

        }, 700);
    });

    // Pausar o reanudar música
    musicToggle.addEventListener("click", () => {

        if (music.paused) {
            playMusic();
        } else {
            music.pause();
            updateMusicButton();
        }
    });

    music.addEventListener("play", updateMusicButton);
    music.addEventListener("pause", updateMusicButton);

    createParticles();

    console.log("SorpresaDeNavidad V1.1");
    console.log("Experiencia inicializada correctamente.");

});
