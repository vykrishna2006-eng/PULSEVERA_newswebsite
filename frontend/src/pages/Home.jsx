import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiStar, FiZap } from 'react-icons/fi';
import api from '../api/axios';
import BreakingNewsTicker from '../components/News/BreakingNewsTicker';
import NewsGrid from '../components/News/NewsGrid';
import NewsCard from '../components/News/NewsCard';
import { CATEGORIES } from '../utils/categoryUtils';
import { useAuth } from '../context/AuthContext';

function SectionHeader({ icon, title }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <span className="text-primary-600 dark:text-primary-400">{icon}</span>
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-primary-200 to-transparent dark:from-primary-900 ml-2" />
    </div>
  );
}

function HeroCard({ article }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative rounded-2xl overflow-hidden cursor-pointer group h-96 shadow-xl"
      onClick={() => navigate('/article', { state: { article, category: 'general' } })}
    >
      <img
        src={article.urlToImage || 'https://picsum.photos/1200/400?random=1'}
        alt={article.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        onError={(e) => {
          e.target.src = 'https://picsum.photos/1200/400?random=99';
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-6">
        <span className="inline-block px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-bold uppercase mb-3">
          🔥 Featured
        </span>

        <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight line-clamp-2">
          {article.title}
        </h1>

        <p className="text-gray-300 text-sm mt-2 line-clamp-1">
          {article.description}
        </p>

        <p className="text-gray-400 text-xs mt-2">
          {article.source?.name}
        </p>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const { user } = useAuth();

  const [latest, setLatest] = useState([]);
  const [trending, setTrending] = useState([]);
  const [recommended, setRecommended] = useState([]);

  const [loading, setLoading] = useState(true);
  const [trendingLoading, setTrendingLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [latestRes, trendingRes, recRes] = await Promise.all([
          api.get('/news/latest?country=in&pageSize=12'),
          api.get('/news/trending'),
          api.get('/news/recommendations')
        ]);

        // ===========================
        // DEBUG LOGS
        // ===========================
        console.log("========== LATEST RESPONSE ==========");
        console.log(latestRes);

        console.log("========== LATEST DATA ==========");
        console.log(latestRes.data);

        console.log("========== LATEST ARTICLES ==========");
        console.log(latestRes.data.articles);

        console.log("========== TRENDING ==========");
        console.log(trendingRes.data);

        console.log("========== RECOMMENDATIONS ==========");
        console.log(recRes.data);

        console.log("Latest count:", latestRes.data?.articles?.length);
        console.log("Trending count:", trendingRes.data?.articles?.length);
        console.log("Recommended count:", recRes.data?.articles?.length);

        // ===========================

        setLatest(latestRes.data.articles || []);
        setTrending(trendingRes.data.articles || []);
        setRecommended(recRes.data.articles || []);
      } catch (e) {
        console.error("FETCH ERROR");
        console.error(e);

        if (e.response) {
          console.log("Status:", e.response.status);
          console.log("Response:", e.response.data);
        }
      } finally {
        setLoading(false);
        setTrendingLoading(false);
      }
    };

    fetchAll();
  }, []);

  return (
    <div className="space-y-10 animate-fade-in">

      <BreakingNewsTicker />

      {!loading && latest.length > 0 && (
        <HeroCard article={latest[0]} />
      )}

      <div>
        <SectionHeader
          icon={<span>🗂️</span>}
          title="Explore Categories"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.key}
              to={`/category/${cat.key}`}
              className="card p-4 text-center hover:scale-105 transition-transform"
            >
              <div className="text-3xl mb-2">{cat.emoji}</div>

              <p className="text-sm font-semibold">
                {cat.label}
              </p>
            </Link>
          ))}
        </div>
      </div>

      <section>
        <SectionHeader
          icon={<FiZap />}
          title="Latest Headlines"
        />

        <NewsGrid
          articles={latest.slice(1)}
          category="general"
          loading={loading}
          cols={3}
        />
      </section>

      <section>
        <SectionHeader
          icon={<FiTrendingUp />}
          title="Trending Now"
        />

        <div className="space-y-3">
          {trendingLoading
            ? [...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="skeleton h-24 rounded-xl"
                />
              ))
            : trending.map((article, i) => (
                <div
                  key={article.url || i}
                  className="flex items-center gap-4"
                >
                  <span className="text-3xl font-black text-gray-300 w-8">
                    {i + 1}
                  </span>

                  <div className="flex-1">
                    <NewsCard
                      article={article}
                      category="general"
                      layout="list"
                    />
                  </div>
                </div>
              ))}
        </div>
      </section>

      {recommended.length > 0 && (
        <section>
          <SectionHeader
            icon={<FiStar />}
            title={
              user
                ? "Recommended For You"
                : "You May Also Like"
            }
          />

          <NewsGrid
            articles={recommended}
            category="general"
            loading={false}
            cols={3}
          />
        </section>
      )}
    </div>
  );
}