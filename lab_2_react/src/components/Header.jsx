function Header() {
    return (
        <header className="flex flex-col items-center bg-blue-600 text-white p-6 shadow-md rounded-b-lg mb-6">
            <h1 className="text-5xl font-bold mb-2 uppercase tracking-wide">Tonnie Thomsen</h1>
            <section className="text-center max-w-2xl mt-4">
                <h2 className="text-2xl font-semibold border-b-2 border-white pb-1 mb-3 inline-block">OBJECTIVE</h2>
                <p className="text-lg opacity-90 leading-relaxed">
                    My primary objective is to provide a safe and nurturing learning environment that encourages student growth and development. I aim to facilitate engaging and challenging instruction that fosters a love for learning, critical thinking, and problem-solving skills.
                </p>
            </section>
        </header>
    );
}
export default Header;