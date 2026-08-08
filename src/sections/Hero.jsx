import myImage from "../assets/picture.JPG"

function Hero() {
    return (
        <div id="home" className="scroll-mt-80 max-w-7xl pt-70 mb-80 md:mb-80 mx-auto p-8 font-mono">
            <div className="flex flex-col-reverse md:flex-row justify-between items-center">
                <div className="flex flex-col items-center">
                    <h1 className="mt-4 text-2xl md:text-6xl bg-linear-to-b from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent">Hello!</h1>
                    <h1 className="mt-4 text-2xl md:text-4xl bg-linear-to-b from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent text-center">I'm Rain Claude Santos.</h1>
                    <p className="mt-4 text-center">An aspiring web developer.</p>
                    <a href="https://www.linkedin.com/in/rain-claude-santos-840706349" className="m-8 relative inline-block group" title="LinkedIn">
                        <div className="absolute inset-1 bg-white rounded-sm" />
                        <svg
                            viewBox="0 0 24 24"
                            className="relative w-16 h-16 fill-[#0077b5] group-hover:fill-[#005582] transition-colors"
                        >
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                    </a>
                </div>
                <div>
                    <img src={myImage} alt="" className="w-60 h-60 md:w-80 md:h-80 rounded-full object-cover object-top" />
                </div>
            </div>
        </div>
    )
}

export default Hero