import axios from 'axios';
import { demoNews } from '../data/fallback';

const NEWS_API_BASE = 'https://newsapi.org/v2';

export async function fetchNews(apiKey) {
  if (!apiKey) {
    console.warn('News API key missing, using demo data');
    return { articles: demoNews, fallback: true };
  }

  try {
    const url = `${NEWS_API_BASE}/top-headlines?category=science&pageSize=10&apiKey=${apiKey}`;
    const response = await axios.get(url, { timeout: 15000 });
    return { ...response.data, fallback: false };
  } catch (err) {
    console.warn('News API failed, using demo data:', err.message);
    return { articles: demoNews, fallback: true };
  }
}

export function getCachedNews() {
  try {
    const raw = localStorage.getItem('iss_news_cache');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const now = Date.now();
    const ttl = 15 * 60 * 1000; // 15 minutes
    if (now - parsed.timestamp > ttl) {
      localStorage.removeItem('iss_news_cache');
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

export function setCachedNews(data) {
  try {
    localStorage.setItem(
      'iss_news_cache',
      JSON.stringify({ data, timestamp: Date.now() })
    );
  } catch (error) {
    console.warn('Failed to cache news:', error);
  }
}
