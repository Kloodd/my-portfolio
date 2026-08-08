import projectImg1 from "../assets/project_screenshot_1.jpg"
import projectImg2 from "../assets/project_screenshot_2.jpg"
import projectImg3 from "../assets/project_screenshot_3.jpg"

import { useState, useEffect } from "react";
export default function Projects() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const projectImages = [projectImg1, projectImg2, projectImg3];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prevSlide) =>
                prevSlide === projectImages.length - 1 ? 0 : prevSlide + 1
            );

        }, 5000);
        return () => clearInterval(timer);
    }, []);
    return (
        <div id="project" className="scroll-mt-25 max-w-2xl mx-auto mt-80 mb-80 flex flex-col justify-center items-center">
            <h1 className="mt-4 text-4xl md:text-6xl font-bold bg-linear-to-b from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent uppercase">projects</h1>
            <div className="p-8">
                <div className="overflow-hidden max-w-5xl w-full mx-auto flex flex-col justify-center items-center rounded-xl">
                    <div className="relative overflow-hidden z-0 bg-zinc-900">
                        <div
                            id="slider"
                            className="flex transition-transform duration-500 ease-in-out "
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            {projectImages.map((src, index) => (
                                <img key={index} src={src} alt="" className="min-w-full object-cover object-left" />
                            ))}
                        </div>
                        <div className="absolute bottom-58 md:bottom-53 -translate-x-1/2 flex space-x-0.5 left-1/2">
                            {projectImages.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentSlide(index)}
                                    className={`m-0.5 w-2.5 h-2.5 rounded-full duration-300 bg-white opacity-50 hover:opacity-100 shadow-md transition-all
                                    ${currentSlide === index
                                            ? 'opacity-100'
                                            : 'opacity-50'
                                        }`}>
                                </button>
                            ))}
                        </div>

                        <div className="flex flex-col justify-center items-center p-8">
                            <p className="font-semibold text-center">Dental Management System - Web Application</p>
                            <ul className="grid grid-cols-2 text-center">
                                <li className="transition ease-in-out hover:-translate-y-1 hover:scale-110 bg-zinc-800 p-2 m-2 rounded-lg select-none">
                                    PHP
                                </li>
                                <li className="transition ease-in-out hover:-translate-y-1 hover:scale-110 bg-zinc-800 p-2 m-2 rounded-lg select-none">
                                    MySQL
                                </li>
                                <li className="transition ease-in-out hover:-translate-y-1 hover:scale-110 bg-zinc-800 p-2 m-2 rounded-lg select-none">
                                    Jquery
                                </li>
                                <li className="transition ease-in-out hover:-translate-y-1 hover:scale-110 bg-zinc-800 p-2 m-2 rounded-lg select-none">
                                    Bootstrap
                                </li>
                            </ul>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    )
}
