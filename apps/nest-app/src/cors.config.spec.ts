import { describe, expect, it, vi } from 'vitest';
import { getCorsOptions } from './cors.config.js';

describe('getCorsOptions', () => {
  it.each([
    'http://localhost:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:5174',
  ])('allows the local frontend origin %s by default', (origin) => {
    const callback = vi.fn();
    getCorsOptions().origin?.(origin, callback);
    expect(callback).toHaveBeenCalledWith(null, true);
  });

  it('accepts an explicit comma separated origin allowlist', () => {
    const callback = vi.fn();
    getCorsOptions('https://app.example.com, https://preview.example.com').origin?.(
      'https://preview.example.com',
      callback,
    );
    expect(callback).toHaveBeenCalledWith(null, true);
  });

  it('rejects an origin outside the allowlist', () => {
    const callback = vi.fn();
    getCorsOptions().origin?.('https://untrusted.example', callback);
    expect(callback).toHaveBeenCalledWith(expect.any(Error));
  });

  it('allows requests without an Origin header', () => {
    const callback = vi.fn();
    getCorsOptions().origin?.(undefined, callback);
    expect(callback).toHaveBeenCalledWith(null, true);
  });
});
