import axios from 'axios';
import type { Station } from '../types';

const API_URL = 'https://gist.githubusercontent.com/neysidev/bbd40032f0f4e167a1e6a8b3e99a490c/raw';

export const fetchStations = async (): Promise<Station[]> => {
  try {
    const response = await axios.get<Station[]>(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching stations:', error);
    throw error;
  }
};
