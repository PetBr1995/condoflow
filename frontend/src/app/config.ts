import { environment } from '../environments/environment';

export const API_CONFIG = {
  get baseUrl(): string {
    // Em desenvolvimento, permite sobrescrever URL via localStorage para testes em rede local
    if (!environment.production && typeof window !== 'undefined') {
      const customUrl = localStorage.getItem('condoflow_api_url');
      if (customUrl) {
        return customUrl.endsWith('/') ? customUrl : `${customUrl}/`;
      }
    }

    return environment.apiUrl.endsWith('/') ? environment.apiUrl : `${environment.apiUrl}/`;
  },

  setCustomUrl(url: string): void {
    if (!environment.production && typeof window !== 'undefined') {
      if (!url || url.trim() === '') {
        localStorage.removeItem('condoflow_api_url');
      } else {
        const urlFormatada = url.trim().endsWith('/') ? url.trim() : `${url.trim()}/`;
        localStorage.setItem('condoflow_api_url', urlFormatada);
      }
    }
  }
};
