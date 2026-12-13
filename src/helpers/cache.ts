const DEFAULT_TTL = 60 * 1000;
const DEFAULT_ERROR_TTL = 10 * 1000;

interface CacheOptions {
  /** Milliseconds that a copy is used before asking again */
  ttl?: number;
  /** Milliseconds before asking again after a failure without any copy */
  errorTtl?: number;
  now?: () => number;
  onError?: (error: unknown) => void;
}

interface Copy<Value> {
  value: Value;
  expiresAt: number;
}

interface Failure {
  error: unknown;
  expiresAt: number;
}

/**
 * Remembers what a function returns for a while. If it fails later, the last
 * good copy is used. It only throws when there is no copy at all.
 *
 * There is one copy for each set of arguments and they are never deleted, so
 * never use it with arguments that visitors can choose, like a search.
 * */
export function withCache<Args extends unknown[], Value>(
  load: (...args: Args) => Promise<Value>,
  {
    ttl = DEFAULT_TTL,
    errorTtl = DEFAULT_ERROR_TTL,
    now = Date.now,
    onError = (error) =>
      console.error("Using the last good copy of the content", error),
  }: CacheOptions = {},
) {
  const copies = new Map<string, Copy<Value>>();
  const failures = new Map<string, Failure>();
  const pending = new Map<string, Promise<Value>>();

  async function refresh(key: string, args: Args) {
    try {
      const value = await load(...args);
      copies.set(key, { value, expiresAt: now() + ttl });
      failures.delete(key);
      return value;
    } catch (error) {
      const copy = copies.get(key);
      if (!copy) {
        failures.set(key, { error, expiresAt: now() + errorTtl });
        throw error;
      }
      onError(error);
      copies.set(key, { ...copy, expiresAt: now() + ttl });
      return copy.value;
    } finally {
      pending.delete(key);
    }
  }

  return (...args: Args): Promise<Value> => {
    const key = JSON.stringify(args);
    const copy = copies.get(key);
    if (copy && now() < copy.expiresAt) return Promise.resolve(copy.value);

    const failure = failures.get(key);
    if (failure && now() < failure.expiresAt) {
      return Promise.reject(failure.error);
    }

    const request = pending.get(key) ?? refresh(key, args);
    pending.set(key, request);
    return request;
  };
}
