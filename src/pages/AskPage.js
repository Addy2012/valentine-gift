import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const HER_NAME = "Priyanka"; // 👈 CHANGE THIS

export default function AskPage() {
    const navigate = useNavigate();

    const audioRef = useRef(null);
    const audioCtxRef = useRef(null);

    const [noStyle, setNoStyle] = useState({});
    const [inputName, setInputName] = useState("");
    const [unlocked, setUnlocked] = useState(false);
    const [showAsk, setShowAsk] = useState(false);
    const [error, setError] = useState("");

    /* 🔓 Unlock + Start Music (iOS REQUIRED) */
    const handleYes = async () => {
        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        if (!audioCtxRef.current) {
            audioCtxRef.current = new AudioContext();
        }

        // 🔐 Resume audio context INSIDE user gesture
        if (audioCtxRef.current.state === "suspended") {
            await audioCtxRef.current.resume();
        }

        // 🎵 Start music BEFORE navigation
        audioRef.current.play().catch(() => { });

        navigate("/yes");
    };

    /* 🔐 Name unlock */
    const handleUnlock = () => {
        if (inputName.trim().toLowerCase() === HER_NAME.toLowerCase()) {
            setUnlocked(true);
            setError("");

            setTimeout(() => {
                setShowAsk(true);
            }, 600);
        } else {
            setError("Hmm… this page is not for you 💔");
        }
    };

    /* 😈 Move NO button */
    const moveNo = () => {
        const x = Math.random() * 300 - 150;
        const y = Math.random() * 200 - 100;

        setNoStyle({
            transform: `translate(${x}px, ${y}px)`
        });
    };

    /* 🔐 LOCK SCREEN */
    if (!showAsk) {
        return (
            <div
                className={`ask-container lock-screen ${unlocked ? "fade-out" : ""
                    }`}
            >
                {/* Hidden audio element (shared across pages) */}
                <audio ref={audioRef} loop playsInline>
                    <source src="/assets/shiddat.mp3" type="audio/mpeg" />
                </audio>

                <h1>
                    {unlocked
                        ? `Welcome, ${HER_NAME} 💖`
                        : "🔐 This page is locked"}
                </h1>

                {!unlocked && (
                    <>
                        <p className="lock-sub">
                            Only someone special can unlock it 💝
                        </p>

                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={inputName}
                            onChange={(e) => setInputName(e.target.value)}
                            className="lock-input"
                        />

                        <button className="yes-btn" onClick={handleUnlock}>
                            Unlock 💕
                        </button>

                        {error && <p className="lock-error">{error}</p>}
                    </>
                )}
            </div>
        );
    }

    /* 💖 ASK PAGE */
    return (
        <div className="ask-container fade-in">
            {/* Audio stays mounted so music continues */}
            <audio ref={audioRef} loop playsInline>
                <source src="/assets/shiddat.mp3" type="audio/mpeg" />
            </audio>

            <h1>💖 Will you be my Valentine? 💖</h1>

            <div className="buttons">
                <button className="yes-btn" onClick={handleYes}>
                    Yes 💕
                </button>

                <button
                    className="no-btn"
                    style={noStyle}
                    onMouseEnter={moveNo}
                    onClick={moveNo}
                >
                    No 😅
                </button>
            </div>
        </div>
    );
}
