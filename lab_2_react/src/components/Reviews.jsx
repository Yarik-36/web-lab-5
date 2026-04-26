import { useState, useEffect } from 'react';

function Reviews() {
    //  збереження масиву відгуків
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        
        const fetchReviews = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts/7/comments');
                const data = await response.json();
                setReviews(data);
                setLoading(false);
            } catch (error) {
                console.error("Помилка при завантаженні відгуків:", error);
                setLoading(false);
            }
        };

        fetchReviews();
    }, []); //  завантажити лише 1 раз при старті

    return (
        <section className="mb-10">
            <h2 className="text-2xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-6 uppercase tracking-wider">Employer Reviews</h2>
            
            
            {loading ? (
                <p className="text-gray-500 italic">Loading reviews...</p>
            ) : (
                <div className="space-y-4">
                    {/* Проходимося по кожному відгуку і створюємо для нього блок */}
                    {reviews.map(review => (
                        <div key={review.id} className="bg-slate-50 p-4 border-l-4 border-blue-500 rounded-r-lg shadow-sm">
                            <strong className="block text-gray-800 capitalize mb-1">{review.name}</strong>
                            <a href={`mailto:${review.email}`} className="text-sm text-blue-600 hover:underline mb-2 block">{review.email}</a>
                            <p className="text-gray-600 text-sm leading-relaxed">"{review.body}"</p>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Reviews;