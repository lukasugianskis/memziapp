/**
 * Global User Data Cache Manager
 * Fetches user data once and stores it for instant access across all pages
 */

export class UserDataCache {
  static CACHE_KEY = 'memzi_user_cache';
  static CACHE_VERSION = 'v1';

  /**
   * Store user data in sessionStorage
   */
  static setUserData(userData) {
    const cacheData = {
      version: this.CACHE_VERSION,
      timestamp: Date.now(),
      data: userData
    };
    sessionStorage.setItem(this.CACHE_KEY, JSON.stringify(cacheData));
  }

  /**
   * Retrieve cached user data
   */
  static getUserData() {
    try {
      const cached = sessionStorage.getItem(this.CACHE_KEY);
      if (!cached) return null;
      
      const cacheData = JSON.parse(cached);
      if (cacheData.version !== this.CACHE_VERSION) return null;
      
      return cacheData.data;
    } catch (e) {
      console.error('Error reading user cache:', e);
      return null;
    }
  }

  /**
   * Update specific fields in cached user data
   */
  static updateUserData(updates) {
    const current = this.getUserData();
    if (!current) return null;
    
    const updated = { ...current, ...updates };
    this.setUserData(updated);
    return updated;
  }

  /**
   * Clear cache
   */
  static clearCache() {
    sessionStorage.removeItem(this.CACHE_KEY);
  }

  /**
   * Check if cache exists and is fresh
   */
  static isCached() {
    return !!this.getUserData();
  }
}

export default UserDataCache;
