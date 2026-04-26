import { useState, useEffect } from 'react';
import Header from './components/Header';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Footer from './components/Footer';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';

function App() {
  //  Стан для теми 
  const [theme, setTheme] = useState('light');

  //  Перевіряємо час та інфу при завантаженні
  useEffect(() => {
    const currentHour = new Date().getHours();
    const isNightTime = currentHour < 7 || currentHour >= 21; 

    const savedTheme = localStorage.getItem('reactTheme');
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      // Якщо нічого не вибрав, ставимо тему залежно від часу
      setTheme(isNightTime ? 'dark' : 'light');
    }
  }, []);

  
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [theme]);

  //  Функція перемикання при натисканні на кнопку
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('reactTheme', newTheme);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 font-sans transition-colors duration-300">
      
      {/* Кнопка  теми */}
      <div className="max-w-4xl mx-auto mb-4 flex justify-end">
        <button 
          onClick={toggleTheme} 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold shadow-md hover:bg-blue-700 transition-colors"
        >
          {theme === 'light' ? '🌙 Темна тема' : '☀️ Світла тема'}
        </button>
      </div>

      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200 transition-colors duration-300">
        <Header />
        <div className="flex flex-col md:flex-row">
          <aside className="w-full md:w-1/3 bg-slate-50 p-8 border-r border-gray-200 transition-colors duration-300">
            <Skills />
            <Footer />
          </aside>
          <main className="w-full md:w-2/3 p-8 transition-colors duration-300">
            <Experience />
            <Education />
            <Reviews />
          </main>
        </div>
      </div>
      <ContactForm />
    </div>
  );
}

export default App;