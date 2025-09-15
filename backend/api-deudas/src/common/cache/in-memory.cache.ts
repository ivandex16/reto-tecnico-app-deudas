export interface CacheConfig {
  ttl?: number; // Time to live in seconds
}

export interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

export class InMemoryCache {
  private static instance: InMemoryCache;
  private cache: Map<string, CacheEntry<any>>;

  private constructor() {
    this.cache = new Map();
  }

  static getInstance(): InMemoryCache {
    if (!InMemoryCache.instance) {
      InMemoryCache.instance = new InMemoryCache();
    }
    return InMemoryCache.instance;
  }

  async get<T>(key: string): Promise<T | null> {
    const entry = this.cache.get(key);
    if (!entry) return null;

    if (entry.expiresAt && entry.expiresAt < Date.now()) {
      this.cache.delete(key);
      return null;
    }

    return entry.data;
  }

  async set<T>(key: string, value: T, config?: CacheConfig): Promise<void> {
    const ttl = config?.ttl || 300; // Default 5 minutes
    const expiresAt = Date.now() + ttl * 1000;

    this.cache.set(key, {
      data: value,
      expiresAt,
    });
  }

  async delete(key: string): Promise<void> {
    this.cache.delete(key);
  }

  async flush(): Promise<void> {
    this.cache.clear();
  }
}
