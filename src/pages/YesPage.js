import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import HeartsAndSparkles from "../components/HeartsAndSparkles";

export default function YesPage() {
    const audioRef = useRef(null);
    const audioCtxRef = useRef(null);
    const analyserRef = useRef(null);
    const dataArrayRef = useRef(null);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        /* ===============================
           AUDIO CONTEXT (ONCE)
        =============================== */
        if (!audioCtxRef.current) {
            const AudioContext =
                window.AudioContext || window.webkitAudioContext;

            const audioContext = new AudioContext();
            const analyser = audioContext.createAnalyser();
            analyser.fftSize = 256;

            const source = audioContext.createMediaElementSource(audio);
            source.connect(analyser);
            analyser.connect(audioContext.destination);

            const bufferLength = analyser.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLength);

            audioCtxRef.current = audioContext;
            analyserRef.current = analyser;
            dataArrayRef.current = dataArray;
        }

        /* ===============================
           BACKGROUND MUSIC
        =============================== */
        audio.volume = 0.7;
        audio.play().catch(() => { });

        /* ===============================
           VOLUME FADE HELPERS
        =============================== */
        let fadeInterval = null;

        const fadeVolume = (from, to, duration = 600) => {
            if (fadeInterval) clearInterval(fadeInterval);

            const steps = Math.floor(duration / 40);
            const step = (to - from) / steps;
            let current = from;

            fadeInterval = setInterval(() => {
                current += step;

                if (
                    (step < 0 && current <= to) ||
                    (step > 0 && current >= to)
                ) {
                    audio.volume = to;
                    clearInterval(fadeInterval);
                    fadeInterval = null;
                } else {
                    audio.volume = Math.min(Math.max(current, 0), 1);
                }
            }, 40);
        };

        /* ===============================
           PANDA VOICE + SMOOTH DUCKING
        =============================== */
        const pandaVoice = new Audio("/assets/panda.mp3");
        pandaVoice.volume = 1;

        pandaVoice.addEventListener("play", () => {
            fadeVolume(audio.volume, 0.1, 700); // 🔽 smooth fade down
        });

        pandaVoice.addEventListener("ended", () => {
            fadeVolume(audio.volume, 0.7, 900); // 🔼 smooth fade up
        });

        const pandaTimer = setTimeout(() => {
            pandaVoice.play().catch(() => { });
        }, 2500);

        /* ===============================
           BEAT + CHORUS DETECTION
        =============================== */
        let lastBeat = 0;
        let chorusLevel = 0;

        const animate = () => {
            const analyser = analyserRef.current;
            const dataArray = dataArrayRef.current;
            if (!analyser || !dataArray) return;

            analyser.getByteFrequencyData(dataArray);

            const avg =
                dataArray.reduce((a, b) => a + b, 0) / dataArray.length;

            const intensity = Math.min(Math.max(avg / 90, 0.6), 1.6);

            const targetChorus = avg > 135 ? 1 : 0;
            chorusLevel += (targetChorus - chorusLevel) * 0.03;

            const bg1 = `rgb(255, ${Math.round(
                214 + chorusLevel * 20
            )}, ${Math.round(224 + chorusLevel * 10)})`;

            const bg2 = `rgb(255, ${Math.round(
                154 + chorusLevel * 10
            )}, ${Math.round(158 + chorusLevel * 25)})`;

            document.documentElement.style.setProperty("--bg-1", bg1);
            document.documentElement.style.setProperty("--bg-2", bg2);
            document.documentElement.style.setProperty(
                "--beat-scale",
                intensity
            );
            document.documentElement.style.setProperty(
                "--beat-glow",
                `${intensity * 12}px`
            );

            if (
                avg > 160 &&
                chorusLevel > 0.6 &&
                Date.now() - lastBeat > 450
            ) {
                confetti({
                    particleCount: 28,
                    spread: 90,
                    origin: { y: 0.6 },
                    colors: ["#ff4d6d", "#ffd6e0", "#ffffff"]
                });
                lastBeat = Date.now();
            }

            requestAnimationFrame(animate);
        };

        animate();

        /* ===============================
           CLEANUP
        =============================== */
        return () => {
            clearTimeout(pandaTimer);
            if (fadeInterval) clearInterval(fadeInterval);
            pandaVoice.pause();
            pandaVoice.currentTime = 0;
        };
    }, []);


    return (
        <div className="yes-container">
            <HeartsAndSparkles />

            <audio ref={audioRef} loop playsInline>
                <source src="/assets/shiddat.mp3" type="audio/mpeg" />
            </audio>

            <h1>💞 SHE SAID YES 💞</h1>

            <img
                src="/assets/bubu-dudu-bubu.gif"
                className="panda"
                alt="Panda"
            />
        </div>
    );
}
