// NexusZip API Endpoint Resolution Helper
const PRODUCTION_BACKEND_URL = "https://nexuszip-backend-production.up.railway.app";

export function getApiBaseUrl() {
  // 1. Explicit env override
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  
  // 2. If running on Vercel / Production web domain
  if (window.location.hostname.includes('vercel.app') || window.location.hostname.includes('nexuszip')) {
    return PRODUCTION_BACKEND_URL;
  }

  // 3. Local dev server fallback (uses Vite proxy or direct local backend)
  return "";
}

export const API_ENDPOINTS = {
  COMPRESS: `${getApiBaseUrl()}/api/compress`,
  EVALUATE: `${getApiBaseUrl()}/api/evaluate`,
  CONFIG: `${getApiBaseUrl()}/api/config`,
  BATCH_COMPRESS: `${getApiBaseUrl()}/api/batch-compress`,
};
