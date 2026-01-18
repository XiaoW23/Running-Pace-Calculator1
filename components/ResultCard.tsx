import React from 'react';

interface ResultCardProps {
  main: string | null;
  sub: string | null;
}

export const ResultCard: React.FC<ResultCardProps> = ({ main, sub }) => {
  if (!main) {
    return (
      <div className="bg-indigo-50 rounded-xl p-8 text-center border border-indigo-100 border-dashed">
        <p className="text-indigo-300 font-medium">输入数据开始计算</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-center text-white shadow-lg transform transition-all duration-300 hover:scale-105">
      <div className="text-indigo-100 text-sm font-medium mb-1 uppercase tracking-wider">
        计算结果
      </div>
      <div className="text-5xl font-extrabold tracking-tight mb-2">
        {main}
      </div>
      {sub && (
        <div className="text-indigo-200 font-medium text-sm bg-black/10 inline-block px-3 py-1 rounded-full">
          {sub}
        </div>
      )}
    </div>
  );
};