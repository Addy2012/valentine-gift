export function unlockAudio(audioRef, audioCtxRef) {
    if (!audioRef.current) return;

    // Resume AudioContext (iOS requirement)
    if (audioCtxRef.current?.state === "suspended") {
        audioCtxRef.current.resume();
    }

    audioRef.current.play().catch(() => { });
}
