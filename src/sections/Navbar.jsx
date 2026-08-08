import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed z-50 left-0 right-0 top-0 bg-zinc-950 border-b border-zinc-800">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between h-16 items-center">
                    <h1 className="font-mono text-2xl font-bold bg-clip-text bg-linear-to-tr from-purple-600 to-indigo-500 text-transparent select-none">Kloodd</h1>
                    <div className="hidden md:flex items-center space-x-8 text-zinc-400">
                        <a href="#home" className="hover:text-zinc-100 text-sm font-medium transition-colors">Home</a>
                        <a href="#aboutme" className="hover:text-zinc-100 text-sm font-medium transition-colors">About</a>
                        <a href="#project" className="hover:text-zinc-100 text-sm font-medium transition-colors">Projects</a>
                        <a href="#contact" className="bg-zinc-200 text-zinc-900 hover:bg-white px-4 py-2 rounded-md text-sm font-semibold transition-all duration-200">
                            Contact
                        </a>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="text-zinc-400 hover:text-zinc-200 focus:outline-none"
                        >
                            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <div className={`absolute left-0 w-full top-16 md:hidden bg-zinc-950 border-t border-zinc-800 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 border-b border-zinc-800' : 'max-h-0 opacity-0'}`}>
                <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col items-center">
                    <a href="#home" onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-zinc-200 block text-base font-medium">Home</a>
                    <a href="#aboutme" onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-zinc-200 block text-base font-medium">About</a>
                    <a href="#project" onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-zinc-200 block text-base font-medium">Projects</a>
                    <a href="#contact" onClick={() => setIsOpen(false)} 
                       className="w-full text-center bg-zinc-200 text-zinc-900 hover:bg-white px-4 py-2 rounded-md text-sm font-semibold transition-all duration-200">
                        Contact
                    </a>
                </div>
            </div>
        </nav>
    );
}

