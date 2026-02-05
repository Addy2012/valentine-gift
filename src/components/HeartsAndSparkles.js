export default function HeartsAndSparkles() {
    return (
        <div className="effects">
            {/* Left side hearts */}
            {Array.from({ length: 7 }).map((_, i) => (
                <span
                    key={`hl-${i}`}
                    className="heart left"
                >
                    ❤️
                </span>
            ))}

            {/* Right side hearts */}
            {Array.from({ length: 7 }).map((_, i) => (
                <span
                    key={`hr-${i}`}
                    className="heart right"
                >
                    ❤️
                </span>
            ))}

            {/* Left side sparkles */}
            {Array.from({ length: 5 }).map((_, i) => (
                <span
                    key={`sl-${i}`}
                    className="sparkle left"
                >
                    ✨
                </span>
            ))}

            {/* Right side sparkles */}
            {Array.from({ length: 5 }).map((_, i) => (
                <span
                    key={`sr-${i}`}
                    className="sparkle right"
                >
                    ✨
                </span>
            ))}
        </div>
    );
}
