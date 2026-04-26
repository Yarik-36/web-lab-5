import { useState, useEffect } from 'react';

function ContactForm() {
    
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        //  таймер 
        
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 30000);

        // Очищаємо таймер, якщо  пішли зі сторінки
        return () => clearTimeout(timer);
    }, []);

    // Якщо isOpen дорівнює false, то нічого не виводимо
    if (!isOpen) return null;

    return (
        //  напівпрозорий фон 
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            
            
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md relative border-t-4 border-blue-600">
                
                {/* Кнопка закриття  */}
                <button 
                    onClick={() => setIsOpen(false)}
                    className="absolute top-3 right-4 text-gray-400 hover:text-red-500 text-3xl font-bold transition-colors"
                >
                    &times;
                </button>
                
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-blue-700 mb-5 text-center uppercase tracking-wide">Leave a message</h2>
                    
                    
                    <form action="https://formspree.io/f/mnjookld" method="POST" className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Ім'я:</label>
                            <input type="text" name="name" required className="w-full border border-gray-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Email:</label>
                            <input type="email" name="email" required className="w-full border border-gray-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Номер телефону:</label>
                            <input type="tel" name="phone" className="w-full border border-gray-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Повідомлення:</label>
                            <textarea name="message" rows="3" required className="w-full border border-gray-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-200 mt-2 shadow-md">
                            Відправити
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ContactForm;