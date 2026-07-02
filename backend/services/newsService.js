const axios = require('axios');
const NodeCache = require('node-cache');

// Cache news for 10 minutes
const cache = new NodeCache({ stdTTL: 600 });

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const BASE_URL = 'https://api.currentsapi.services/v1';

const categoryMap = {
  sports: 'sports',
  politics: 'politics',
  business: 'business',
  technology: 'technology',
  entertainment: 'entertainment',
  world: 'world',
  health: 'health',
  science: 'science',
  automobile: 'automotive',
  education: 'education',
  general: 'news'
};

// Convert Currents response into NewsAPI format
function formatArticles(news) {
  return (news || []).map(article => ({
    source: {
      id: null,
      name: article.author || "Currents"
    },
    author: article.author,
    title: article.title,
    description: article.description,
    url: article.url,
    urlToImage: article.image,
    publishedAt: article.published,
    content: article.description
  }));
}

const fetchNews = async (params) => {
  const cacheKey = JSON.stringify(params);
  const cached = cache.get(cacheKey);

  if (cached) return cached;

  try {

    let endpoint = '/latest-news';

    const query = {
      apiKey: NEWS_API_KEY
    };

    if (params.category && params.category !== 'news') {
      endpoint = '/search';
      query.category = params.category;
    }

    const response = await axios.get(BASE_URL + endpoint, {
      params: query,
      timeout: 10000
    });

    const data = {
      status: "ok",
      totalResults: response.data.news.length,
      articles: formatArticles(response.data.news)
    };

    cache.set(cacheKey, data);

    return data;

  } catch (err) {
    throw new Error(err.response?.data?.message || err.message);
  }
};

const searchNews = async (params) => {

  const cacheKey = "search_" + JSON.stringify(params);

  const cached = cache.get(cacheKey);

  if (cached) return cached;

  try {

    const response = await axios.get(BASE_URL + "/search", {
      params: {
        apiKey: NEWS_API_KEY,
        keywords: params.q
      },
      timeout: 10000
    });

    const data = {
      status: "ok",
      totalResults: response.data.news.length,
      articles: formatArticles(response.data.news)
    };

    cache.set(cacheKey, data);

    return data;

  } catch (err) {
    throw new Error(err.response?.data?.message || err.message);
  }
};

module.exports = {
  fetchNews,
  searchNews,
  categoryMap
};