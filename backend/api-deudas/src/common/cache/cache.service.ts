import { Injectable } from '@nestjs/common';
import { InMemoryCache, CacheConfig } from './in-memory.cache';

@Injectable()
export class CacheService {
  private cache: InMemoryCache;

  constructor() {
    this.cache = InMemoryCache.getInstance();
  }

  async get<T>(key: string): Promise<T | null> {
    return this.cache.get<T>(key);
  }

  async set<T>(key: string, value: T, config?: CacheConfig): Promise<void> {
    await this.cache.set(key, value, config);
  }

  async delete(key: string): Promise<void> {
    await this.cache.delete(key);
  }

  async flush(): Promise<void> {
    await this.cache.flush();
  }

  generateKey(prefix: string, ...parts: string[]): string {
    return `${prefix}:${parts.join(':')}`;
  }
}
