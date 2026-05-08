import axios from 'axios';
import { getSimulatedIssPosition } from '../data/fallback';

const ISS_API_URL = 'http://api.open-notify.org/iss-now.json';

export async function fetchIssLocation() {
  try {
    const response = await axios.get(ISS_API_URL, { timeout: 8000 });
    return { data: response.data, fallback: false };
  } catch (err) {
    console.warn('ISS API failed, using simulated fallback:', err.message);
    return { data: getSimulatedIssPosition(), fallback: true };
  }
}
