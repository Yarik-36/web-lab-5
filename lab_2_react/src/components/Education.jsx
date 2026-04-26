function Education() {
    return (
        <div className="space-y-8">
            <section>
                <h2 className="text-2xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-4 uppercase tracking-wider">Education</h2>
                <div className="hover:scale-[1.02] transition-transform origin-left cursor-pointer bg-white p-2">
                    <h3 className="text-xl font-bold text-gray-800">Bellows College <span className="text-gray-500 text-base font-normal">| Santa Fe, NM</span></h3>
                    <p className="text-blue-600 font-medium mt-1">Bachelor’s Degree in Elementary Education</p>
                </div>
            </section>
            
            <section>
                <h2 className="text-2xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-4 uppercase tracking-wider">Communication</h2>
                <p className="text-gray-700 leading-relaxed">Collaborating with colleagues, parents, and community members to support student learning and achievement is an essential responsibility of an elementary school teacher.</p>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-4 uppercase tracking-wider">Leadership</h2>
                <p className="text-gray-700 leading-relaxed">As a teacher, I maintain a positive classroom environment that promotes student engagement, behavior management, and social-emotional development.</p>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-4 uppercase tracking-wider">References</h2>
                <p className="text-gray-500 italic">Available upon request.</p>
            </section>
        </div>
    );
}

export default Education;