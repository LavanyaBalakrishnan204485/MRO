import { useState, useCallback } from 'react';


interface ApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface RequestOptions extends RequestInit {
  body?: any;
}

interface UseApiHook<T> {
  response: ApiResponse<T>;
  callApi: (url: string, options?: RequestOptions) => Promise<T | null>;
}

export function useApi<T>(initialData: T | null = null): UseApiHook<T> {
  const [data, setData] = useState<T | null>(initialData);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const callApi = useCallback(async (url: string, options?: RequestOptions): Promise<T | null> => {
    setLoading(true); // Start loading
    setError(null);   // Clear previous errors

    try {
      const response = await fetch(url, {
          method: options?.method,
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(options?.body),
        });

      if (!response.ok) {
        // Attempt to parse error message from response, otherwise use status text
        let errorMessage = `HTTP error! Status: ${response.status}`;
        try {
          const errorData = await response.json();
          if (errorData.message) {
            errorMessage = errorData.message;
          }
        } catch (parseError) {
          // Fallback if error response is not JSON
        }
        throw new Error(errorMessage);
      }
      if (response.status === 204) {
        setData(null);
        return null;
      }
      const result: T = await response.json();
      setData(result); 
      return result;

    } catch (err: any) {
      console.error('API call failed:', err);
      setError(err.message || 'An unknown error occurred');
      setData(null); 
      return null; 
    } finally {
      setLoading(false); 
    }
  }, []);
  
  return {
    response: { data, loading, error },
    callApi,
  };
}