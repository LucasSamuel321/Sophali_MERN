import { SERVERURL } from '@env';

// Environment configuration
export const ENV = {
  SERVER_URL: SERVERURL,
  // Add other environment variables here as needed
  // API_KEY: API_KEY,
  // DEBUG_MODE: DEBUG_MODE === 'true',
};

// Helper function to get environment variable with fallback
export const getEnvVar = (key: keyof typeof ENV, fallback?: string): string => {
  return ENV[key] || fallback || '';
};

// Example usage:
// const serverUrl = getEnvVar('SERVER_URL', 'http://localhost:3000');
