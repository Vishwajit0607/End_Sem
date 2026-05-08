import axios from 'axios';
import { fallbackAstros } from '../data/fallback';

const ASTROS_API_URL = 'http://api.open-notify.org/astros.json';

export async function fetchAstros() {
  try {
    const response = await axios.get(ASTROS_API_URL, { timeout: 8000 });
    return { data: response.data, fallback: false };
  } catch (err) {
    console.warn('Astros API failed, using fallback data:', err.message);
    return { data: fallbackAstros, fallback: true };
  }
}
