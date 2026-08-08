function SkillCards({ title, skills }) {
    const isSingleItem = skills.length === 1;
    return (
        <div className="bg-zinc-900 p-6 md:p-8 rounded-xl flex flex-col justify-start items-center text-center">
            <p className="text-zinc-200 mb-2 font-semibold">{title}</p>
            <ul className= {`${isSingleItem ? 'flex justify-start': 'grid grid-cols-2 gap-2'}`}>
                {skills.map((skill) => (
                    <li key={skill.id} className="transition ease-in-out hover:-translate-y-1 hover:scale-110 bg-zinc-800 p-2 m-2 rounded-lg select-none">
                        {skill.item}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default SkillCards