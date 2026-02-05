function Hearts() {
    return (
        <div className="hearts">
            {Array.from({ length: 20 }).map((_, i) => (
                <span key={i}>❤️</span>
            ))}
        </div>
    );
}

export default Hearts;