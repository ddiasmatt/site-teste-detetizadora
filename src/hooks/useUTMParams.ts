import { useEffect } from 'react';

const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

export type UTMParams = Partial<Record<(typeof UTM_KEYS)[number], string>>;

export function useUTMParams() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const captured: UTMParams = {};
    UTM_KEYS.forEach((k) => {
      const v = params.get(k);
      if (v) captured[k] = v;
    });
    if (Object.keys(captured).length > 0) {
      sessionStorage.setItem('utm_params', JSON.stringify(captured));
    }
  }, []);
}

export function getStoredUTMs(): UTMParams {
  try {
    const raw = sessionStorage.getItem('utm_params');
    return raw ? (JSON.parse(raw) as UTMParams) : {};
  } catch {
    return {};
  }
}
