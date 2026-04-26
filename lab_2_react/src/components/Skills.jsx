function Skills() {
    return (
        <section className="mb-10">
            <h2 className="text-xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-5 uppercase tracking-wider">Skills</h2>
            <ul className="space-y-3">
                {}
                {['Communication', 'Problem-solving', 'Critical thinking', 'Time management', 'Lesson planning', 'Leadership', 'Creative writing'].map((skill, index) => (
                    
                    <li key={index} className="flex items-center text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                        {skill}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Skills;