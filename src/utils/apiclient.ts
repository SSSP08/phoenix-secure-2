/**
 * API Client for FairScore Engine Frontend
 * Simple integration layer between React frontend and Node.js backend
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class APIClient {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('auth_token');
  }

  setToken(token: string): void {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  clearToken(): void {
    this.token = null;
    localStorage.removeItem('auth_token');
  }

  private getHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    return headers;
  }

  private async request<T>(
    method: string,
    endpoint: string,
    body?: unknown
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      method,
      headers: this.getHeaders(),
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || `API Error: ${response.statusText}`);
    }

    return response.json();
  }

  // Auth endpoints
  async register(email: string, name: string, password: string) {
    const data = await this.request<{
      token: string;
      user: { id: string; email: string; name: string };
    }>('POST', '/auth/register', { email, name, password });
    this.setToken(data.token);
    return data;
  }

  async login(email: string, password: string) {
    const data = await this.request<{
      token: string;
      user: { id: string; email: string; name: string };
    }>('POST', '/auth/login', { email, password });
    this.setToken(data.token);
    return data;
  }

  async logout() {
    await this.request('POST', '/auth/logout');
    this.clearToken();
  }

  // User endpoints
  async getUserProfile() {
    return this.request('GET', '/user/profile');
  }

  async updateFeatures(features: unknown) {
    return this.request('PUT', '/user/features', { features });
  }

  async getFeatureWeights() {
    return this.request('GET', '/user/feature-weights');
  }

  async updateConsent(consent: unknown) {
    return this.request('PUT', '/user/consent', { consent });
  }

  // Bias endpoints
  async getBiasMetrics() {
    return this.request('GET', '/bias/metrics');
  }

  async getUserBiasAnalysis(userId: string) {
    return this.request('GET', `/bias/analysis/${userId}`);
  }

  async analyzeBias(userId: string, category: string) {
    return this.request('POST', '/bias/analyze', { userId, category });
  }
}

export const api = new APIClient();
