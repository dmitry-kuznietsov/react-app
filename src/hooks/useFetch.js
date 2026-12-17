import { delayFn } from '@/helpers/delayFn';
import { useState } from 'react';

export const useFetch = (callback) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchFn = async (arg) => {
    try {
      setIsLoading(true);
      setError('');
      await delayFn();

      const response = await callback(arg);
      return response;
    } catch (error) {
      setError(error.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return [fetchFn, isLoading, error];
};
