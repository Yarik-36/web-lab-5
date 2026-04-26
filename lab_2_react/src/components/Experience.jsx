function Experience() {
    return (
        <section className="mb-10">
            <h2 className="text-2xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-6 uppercase tracking-wider">Experience</h2>
            <div className="space-y-4">
                
                {/* Блок роботи 1 */}
                <div className="group hover:bg-blue-50 p-4 rounded-xl transition-colors cursor-pointer">
                    <span className="text-sm font-semibold text-gray-500 tracking-wide">JAN 20XX – AUG 20XX</span>
                    <h3 className="text-lg font-bold text-gray-800 mt-1">Teacher <span className="text-blue-600 font-normal">| Balsam Elementary School</span></h3>
                    <p className="text-sm text-gray-500">Santa Fe, NM</p>
                </div>

                {/* Блок роботи 2 */}
                <div className="group hover:bg-blue-50 p-4 rounded-xl transition-colors cursor-pointer">
                    <span className="text-sm font-semibold text-gray-500 tracking-wide">OCT 20XX – MAY 20XX</span>
                    <h3 className="text-lg font-bold text-gray-800 mt-1">Teacher’s Aide <span className="text-blue-600 font-normal">| Balsam Elementary School</span></h3>
                    <p className="text-sm text-gray-500">Santa Fe, NM</p>
                </div>

                {/* Блок роботи 3 */}
                <div className="group hover:bg-blue-50 p-4 rounded-xl transition-colors cursor-pointer">
                    <span className="text-sm font-semibold text-gray-500 tracking-wide">SEP 20XX – JUN 20XX</span>
                    <h3 className="text-lg font-bold text-gray-800 mt-1">Teacher’s Aide <span className="text-blue-600 font-normal">| Balsam Elementary School</span></h3>
                    <p className="text-sm text-gray-500">Santa Fe, NM</p>
                </div>

            </div>
            
            
            <p className="mt-6 text-gray-700 leading-relaxed bg-blue-50 p-5 rounded-lg border-l-4 border-blue-500">
                <strong className="text-blue-900">Key responsibilities:</strong> planning and delivering effective instruction across various subjects and grade levels, assessing and monitoring student progress, and providing individualized support and intervention as needed.
            </p>
        </section>
    );
}

export default Experience;