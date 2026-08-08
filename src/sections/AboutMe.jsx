import SkillCards from "../components/SkillCards"

const programmingLanguages = [
    { id: 1, item: "Java" },
    { id: 2, item: "C#" },
    { id: 3, item: "PHP" },
    { id: 4, item: "Javascript" },
];

const webDevelopment = [
    { id: 1, item: "HTML" },
    { id: 2, item: "CSS" },
];

const softwareTools = [
    { id: 1, item: "Canva" },
    { id: 2, item: "Visual Studio" },
    { id: 3, item: "VS Code" },
];

const databaseManagement = [
    { id: 1, item: "MS SQL" },
    { id: 2, item: "MySQL" },
];

const methodologies = [
    { id: 1, item: "Agile" },
];

const frameworkLibraries = [
    { id: 1, item: "Bootstrap" },
    { id: 2, item: "Tailwind" },
    { id: 3, item: "Jquery" },
    { id: 4, item: "React" },
];


function AboutMe() {
    return (
        <div id="aboutme" className="scroll-mt-10 max-w-4xl mx-auto flex flex-col items-center">
            <h1 className="mt-10 text-4xl md:text-6xl font-bold bg-linear-to-b from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent uppercase">about me</h1>
            <p className="px-5 mt-4 text-sm md:text-base text-center">
                Enthusiastic and adaptable IT graduate with a strong foundational knowledge in programming. Committed to
                continuous learning and possesses a strong growth mindset. Eager to apply hands-on experience gained
                through relevant coursework to solve real-world problems.
            </p>

            <div className="mx-auto p-2 md:p-8 flex flex-col items-center">
                <h1 className="mb-6 text-zinc-200 text-3xl md:text-4xl font-bold">Skills</h1>
                <div className="w-full max-w-4xl rounded-xl">
                    <div className="flex">
                        <div className="flex flex-col md:grid grid-cols-2 gap-4 md:gap-10 p-6 md:p-8">
                            <SkillCards title={"Programming Languages"} skills={programmingLanguages} />
                            <SkillCards title={"Framework & Libraries"} skills={frameworkLibraries} />
                            <SkillCards title={"Web Development"} skills={webDevelopment} />
                            <SkillCards title={"Software & Tools"} skills={softwareTools} />
                            <SkillCards title={"Database Management"} skills={databaseManagement} />
                            <SkillCards title={"Methodologies"} skills={methodologies} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto p-8 flex flex-col justify-center items-center">
                <h1 className="mb-10 text-zinc-100 text-4xl font-bold">Education</h1>
                <div className="bg-zinc-900 p-8 rounded-xl flex flex-col justify-center">
                    <p className="font-semibold">STI College Malolos</p>
                    <p className="font-semibold">Bachelor's degree in Information Technology</p>
                    <p>2021-2025</p>
                </div>

            </div>

            <div className="max-w-4xl mx-auto p-8 flex flex-col justify-center items-center">
                <h1 className="mb-10 text-zinc-100 text-4xl font-bold">Work Experience</h1>
                <div className="bg-zinc-900 p-8 rounded-xl flex flex-col justify-center">
                    <p className="font-semibold">PLDT Inc.</p>
                    <p className="font-semibold">Customer Experience Service Delivery Associate (Intern)</p>
                    <ul>
                        <li>- Inventory Management: Listing new equipment and used equipment</li>
                        <li>- Line Testing: Call PLDT subscribers to check if their line is working properly</li>
                        <li>- Troubleshoot and repair</li>
                        <li>- Install and test set-top box and routers</li>
                    </ul>
                </div>

            </div>
        </div>
    )
}

export default AboutMe