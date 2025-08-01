export type CacheEntry<T> = {
    createdAt: number;
    val: T;
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(interval: number) {
        this.#interval = interval;
        this.#startReapLoop();
    }

    // CRUD

    add<T>(key: string, val: T) {
        const entry = {
            createdAt: Date.now(),
            val: val,
        };

        this.#cache.set(key, entry);
    }

    get<T>(key: string): CacheEntry<any> | undefined {
        return this.#cache.get(key);
    }


    // Lifecycle

    #reap() {
        for (const key of this.#cache.keys()) {
            // Retrieve the CahceEntry object.
            const entry = this.get(key);
            // If the object is undefined, continue.
            if (entry === undefined) {
                continue;
            }
            // Check if the entry is older than the
            // #interval property. If so, remove it
            // from the cache.
            if ((Date.now() - this.#interval) > entry.createdAt) {
                this.#cache.delete(key);
            }
        }
    }

    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
}
