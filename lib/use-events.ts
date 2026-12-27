"use client";

import { useState, useEffect } from 'react';
import type { GitHubEventData } from './github-events';

export function useEvents() {
  const [events, setEvents] = useState<GitHubEventData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stale, setStale] = useState(false);

  async function load(method: 'GET' | 'POST') {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/events', { method });
      const result = await response.json();
      if ((!result.success && !result.cached) || !Array.isArray(result.data)) {
        throw new Error(result.error || 'Failed to fetch events');
      }
      setEvents(result.data);
      setStale(!result.success);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch events');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load('GET');
  }, []);

  return { events, loading, error, stale, refresh: () => load('POST') };
}
