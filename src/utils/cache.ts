import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 60 * 60, checkperiod: 120 }); // 1 hour TTL

export function setCache(key: string, value: any) {
    try {
        cache.set(key, value);
    } catch (error) {
        console.error(`Error setting cache for key ${key}:`, error);
    }
}

export function getCache(key: string) {
    try {
        return cache.get(key);
    } catch (error) {
        console.error(`Error retrieving cache for key ${key}:`, error);
        return null;
    }
}

export function delCache(key: string) {
    try {
        cache.del(key);
    } catch (error) {
        console.error(`Error deleting cache for key ${key}:`, error);
    }
}