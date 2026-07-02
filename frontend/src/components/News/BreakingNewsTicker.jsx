import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

export default function BreakingNewsTicker() {
  const [headlines, setHeadlines] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/news/breaking')
      .then(res => setHeadlines(res.data.articles || []))
      .catch(() => {});
  }, []);

  if (!headlines.length) return null;

  const ticker = [...headlines, ...headlines]; // duplicate for seamless loop

  return (
    <div className="bg-primary-600 text-white py-2.5 overflow-hidden rounded-xl mb-6">
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0 bg-white/20 px-4 py-0.5 rounded-full mx-3">
          <span className="text-xs font-black tracking-wider uppercase flex items-center gap-1.5">
            🔴 <span>Breaking</span>
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="flex animate-[ticker_40s_linear_infinite] gap-12 whitespace-nowrap">
            {ticker.map((article, i) => (
              <span
                key={i}
                className="cursor-pointer hover:underline text-sm font-medium flex-shrink-0"
                onClick={() => navigate('/article', { state: { article, category: 'general' } })}
              >
                {article.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
