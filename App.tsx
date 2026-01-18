import React from 'react';
import { Calculator } from './components/Calculator';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-6 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <header className="mb-8 text-center text-white">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl drop-shadow-md">
          🏃 极速配速
        </h1>
        <p className="mt-2 text-indigo-100 text-sm sm:text-base">
          专业的跑步数据计算工具
        </p>
      </header>

      <main className="w-full max-w-md">
        <Calculator />
      </main>

      <footer className="mt-8 text-center text-indigo-200 text-xs">
        <p>&copy; {new Date().getFullYear()} Running Tools</p>
      </footer>
    </div>
  );
};

export default App;