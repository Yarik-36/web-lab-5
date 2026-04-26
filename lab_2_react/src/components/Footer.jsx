import { useState, useEffect } from 'react';

function Footer() {
    // Створюємо стан для збереження інформації про систему
    const [systemInfo, setSystemInfo] = useState({ os: '', browser: '' });

    // useEffect виконається один раз при завантаженні футера
    useEffect(() => {
        // 1. Отримуємо дані про платформу та браузер
        const info = {
            os: navigator.platform,
            browser: navigator.userAgent
        };
        
        // 2. Зберігаємо у localStorage
        localStorage.setItem('reactSystemInfo', JSON.stringify(info));

        // 3. Зчитуємо з localStorage і записуємо в стан (щоб React це відмалював)
        const savedInfo = JSON.parse(localStorage.getItem('reactSystemInfo'));
        if (savedInfo) {
            setSystemInfo(savedInfo);
        }
    }, []); // Порожній масив означає "виконати лише 1 раз"

    return (
        <footer>
            <h2 className="text-xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-5 uppercase tracking-wider">Contacts</h2>
            <address className="not-italic text-gray-700 space-y-5 text-sm">
                <div className="hover:text-blue-600 transition-colors">
                    <strong className="block text-gray-900 mb-1 tracking-wider text-xs">ADDRESS</strong>
                    987 6th Ave<br />Santa Fe, NM 76543<br />USA
                </div>
                <div className="hover:text-blue-600 transition-colors">
                    <strong className="block text-gray-900 mb-1 tracking-wider text-xs">PHONE</strong>
                    706.555.0123
                </div>
                <div className="hover:text-blue-600 transition-colors">
                    <strong className="block text-gray-900 mb-1 tracking-wider text-xs">EMAIL</strong>
                    <a href="mailto:tonnie@example.com" className="underline decoration-blue-300 underline-offset-4">tonnie@example.com</a>
                </div>
                <div className="hover:text-blue-600 transition-colors">
                    <strong className="block text-gray-900 mb-1 tracking-wider text-xs">WEBSITE</strong>
                    <a href="http://www.interestingsite.com" className="underline decoration-blue-300 underline-offset-4">www.interestingsite.com</a>
                </div>
            </address>

            {/* Блок з системною інформацією, стилізований через Tailwind */}
            <div className="mt-8 pt-4 border-t border-gray-200">
                <strong className="text-blue-700 text-sm tracking-wider">System Info:</strong>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    OS: {systemInfo.os} | Browser: {systemInfo.browser}
                </p>
            </div>
        </footer>
    );
}

export default Footer;