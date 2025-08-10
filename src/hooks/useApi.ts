import { useState, useCallback } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const request = useCallback(async (config: AxiosRequestConfig) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios(config);
      return response.data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const get = useCallback((url: string, params?: any) => {
    return request({ method: 'GET', url, params });
  }, [request]);

  const post = useCallback((url: string, data: any) => {
    return request({ method: 'POST', url, data });
  }, [request]);

  return { get, post, loading, error };
};