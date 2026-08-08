function Contact() {
    return (
        <div id="contact" className="scroll-mt-16 max-w-4xl mx-auto pb-60 md:pb-50 flex flex-col justify-center items-center">
            <h1 className="mb-4 text-4xl md:text-6xl font-bold bg-linear-to-b from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent uppercase">contact</h1>
            <form action="" className="space-y-5 w-full px-4">
                <div>
                    <input type="text" className="p-2 w-full bg-zinc-900 rounded-xl" placeholder="sample" />
                </div>
                <div>
                    <textarea name="" id="" className="p-2 w-full bg-zinc-900 rounded-xl resize-none" rows={10} placeholder="message here"></textarea>
                </div>
                <div className="flex justify-center">
                    <button className="bg-zinc-200 text-zinc-900 hover:bg-white w-full p-4 rounded-md text-sm font-semibold transition-all duration-200 shadow-sm">
                        Send
                    </button>
                </div>
            </form>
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
    )
}
export default Contact