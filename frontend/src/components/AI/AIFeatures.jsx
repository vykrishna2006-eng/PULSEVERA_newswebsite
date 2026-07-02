import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiZap, FiBarChart2, FiShield, FiVolume2, FiGlobe, FiChevronDown, FiSquare
} from 'react-icons/fi';

// --- AI Summary (rule-based extractive summarization) ---
function summarize(text, sentences = 5) {
  if (!text) return 'No content available to summarize.';
  const sents = text.match(/[^.!?]+[.!?]+/g) || [text];
  return sents.slice(0, sentences).join(' ');
}

// --- Sentiment Analysis (keyword-based) ---
function analyzeSentiment(text) {
  if (!text) return { label: 'Neutral', emoji: '😐', score: 50, type: 'neutral' };
  const t = text.toLowerCase();
  const pos = ['win', 'success', 'growth', 'positive', 'increase', 'achieve', 'record', 'best', 'improve', 'rise', 'gain', 'hope', 'peace', 'happy', 'great'];
  const neg = ['crisis', 'fail', 'death', 'attack', 'loss', 'disaster', 'conflict', 'war', 'decline', 'fall', 'crash', 'protest', 'arrest', 'killed', 'violence'];
  let posScore = pos.filter(w => t.includes(w)).length;
  let negScore = neg.filter(w => t.includes(w)).length;
  if (posScore > negScore) return { label: 'Positive', emoji: '😊', score: Math.min(95, 60 + posScore * 5), type: 'positive' };
  if (negScore > posScore) return { label: 'Negative', emoji: '😡', score: Math.min(95, 60 + negScore * 5), type: 'negative' };
  return { label: 'Neutral', emoji: '😐', score: 50, type: 'neutral' };
}

// --- Fake News Detection (heuristic) ---
function detectCredibility(article) {
  let score = 70;
  const knownSources = ['reuters', 'bbc', 'ap', 'ndtv', 'times of india', 'the hindu', 'bloomberg', 'cnn', 'guardian'];
  const source = (article.source?.name || '').toLowerCase();
  if (knownSources.some(s => source.includes(s))) score += 20;
  if (article.author) score += 5;
  if (article.description && article.description.length > 100) score += 5;
  score = Math.min(score, 98);
  return {
    score,
    genuine: score >= 75,
    label: score >= 75 ? `${score}% Genuine` : 'Warning: May contain misinformation',
    color: score >= 75 ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'
  };
}

const LANGUAGES = [
  { code: 'te', label: 'Telugu', flag: '🇮🇳' },
  { code: 'hi', label: 'Hindi', flag: '🇮🇳' },
  { code: 'ta', label: 'Tamil', flag: '🇮🇳' },
  { code: 'kn', label: 'Kannada', flag: '🇮🇳' },
  { code: 'fr', label: 'French', flag: '🇫🇷' },
  { code: 'de', label: 'German', flag: '🇩🇪' },
  { code: 'es', label: 'Spanish', flag: '🇪🇸' },
  { code: 'ar', label: 'Arabic', flag: '🇸🇦' },
];

export default function AIFeatures({ article }) {
  const [activeTab, setActiveTab] = useState(null);
  const [translating, setTranslating] = useState(false);
  const [translated, setTranslated] = useState(null);
  const [selectedLang, setSelectedLang] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const utteranceRef = useRef(null);

  const fullText = [article.title, article.description, article.content].filter(Boolean).join('. ');
  const summary = summarize(fullText);
  const sentiment = analyzeSentiment(fullText);
  const credibility = detectCredibility(article);

  // Text-to-Speech
  const handleSpeak = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(fullText.slice(0, 2000));
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  useEffect(() => {
    return () => window.speechSynthesis.cancel();
  }, []);

  // Translation via Google Translate API (no key needed for basic use)
  const handleTranslate = async (langCode) => {
    setSelectedLang(langCode);
    setTranslating(true);
    setTranslated(null);
    try {
      const text = article.title + '. ' + (article.description || '');
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${langCode}&dt=t&q=${encodeURIComponent(text)}`;
      const res = await fetch(url);
      const data = await res.json();
      const result = data[0].map(item => item[0]).join('');
      setTranslated(result);
    } catch {
      setTranslated('Translation failed. Please try again.');
    } finally {
      setTranslating(false);
    }
  };

  const tabs = [
    { id: 'summary', label: 'AI Summary', icon: <FiZap /> },
    { id: 'sentiment', label: 'Sentiment', icon: <FiBarChart2 /> },
    { id: 'credibility', label: 'Credibility', icon: <FiShield /> },
    { id: 'tts', label: 'Read Aloud', icon: <FiVolume2 /> },
    { id: 'translate', label: 'Translate', icon: <FiGlobe /> },
  ];

  return (
    <div className="card p-5 mt-6">
      <div className="flex items-center gap-2 mb-4">
        <FiZap className="w-5 h-5 text-primary-600" />
        <h2 className="font-bold text-lg text-gray-900 dark:text-white">AI Features</h2>
      </div>

      {/* Tab buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(activeTab === tab.id ? null : tab.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all border
              ${activeTab === tab.id
                ? 'bg-primary-600 text-white border-primary-600'
                : 'bg-gray-100 dark:bg-dark-border text-gray-700 dark:text-gray-300 border-transparent hover:border-primary-400'}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'summary' && (
          <motion.div key="summary" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-4 border border-primary-200 dark:border-primary-800">
            <p className="text-sm font-semibold text-primary-700 dark:text-primary-400 mb-2 flex items-center gap-1">
              <FiZap /> AI Summary
            </p>
            <p className="text-gray-800 dark:text-gray-200 text-sm leading-relaxed">{summary}</p>
          </motion.div>
        )}

        {activeTab === 'sentiment' && (
          <motion.div key="sentiment" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="flex flex-wrap gap-3">
            {[
              { type: 'positive', label: 'Positive', emoji: '😊', color: 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800' },
              { type: 'negative', label: 'Negative', emoji: '😡', color: 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800' },
              { type: 'neutral', label: 'Neutral', emoji: '😐', color: 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800' },
            ].map(s => (
              <div key={s.type}
                className={`flex-1 min-w-[100px] p-3 rounded-xl border flex flex-col items-center gap-1 font-semibold text-sm
                  ${s.type === sentiment.type ? s.color + ' ring-2 ring-offset-1 ring-current' : 'bg-gray-50 dark:bg-dark-border text-gray-400 border-gray-200 dark:border-dark-border opacity-60'}`}>
                <span className="text-2xl">{s.emoji}</span>
                <span>{s.label}</span>
                {s.type === sentiment.type && <span className="text-xs font-bold">{sentiment.score}%</span>}
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'credibility' && (
          <motion.div key="cred" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="bg-gray-50 dark:bg-dark-border rounded-xl p-4">
            <div className="flex items-center gap-3">
              <FiShield className={`w-8 h-8 ${credibility.color}`} />
              <div>
                <p className={`font-bold text-lg ${credibility.color}`}>{credibility.label}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Based on source reputation, author presence, and content quality
                </p>
              </div>
            </div>
            <div className="mt-3 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div className={`h-2 rounded-full transition-all ${credibility.genuine ? 'bg-green-500' : 'bg-yellow-500'}`}
                style={{ width: `${credibility.score}%` }} />
            </div>
          </motion.div>
        )}

        {activeTab === 'tts' && (
          <motion.div key="tts" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="flex items-center gap-4">
            <button onClick={handleSpeak}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all
                ${isSpeaking ? 'bg-red-600 text-white hover:bg-red-700' : 'btn-primary'}`}>
              {isSpeaking ? <><FiSquare /> Stop Reading</> : <><FiVolume2 /> 🔊 Read Article</>}
            </button>
            {isSpeaking && (
              <div className="flex gap-1 items-center">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-1 bg-primary-500 rounded-full animate-bounce"
                    style={{ height: `${8 + i * 4}px`, animationDelay: `${i * 0.1}s` }} />
                ))}
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'translate' && (
          <motion.div key="translate" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="flex flex-wrap gap-2 mb-3">
              {LANGUAGES.map(lang => (
                <button key={lang.code} onClick={() => handleTranslate(lang.code)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all
                    ${selectedLang === lang.code ? 'bg-primary-600 text-white border-primary-600' : 'bg-gray-100 dark:bg-dark-border text-gray-700 dark:text-gray-300 border-transparent hover:border-primary-400'}`}>
                  {lang.flag} {lang.label}
                </button>
              ))}
            </div>
            {translating && <p className="text-sm text-gray-500 animate-pulse">Translating...</p>}
            {translated && (
              <div className="bg-gray-50 dark:bg-dark-border rounded-xl p-4 text-sm text-gray-800 dark:text-gray-200 leading-relaxed">
                {translated}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
