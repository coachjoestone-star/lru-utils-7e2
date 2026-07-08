'use strict';
// A tiny LRU cache.
class LRUCache {
  constructor(max = 100) { this.max = max; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return undefined;
    const val = this.map.get(key);
    this.map.delete(key); this.map.set(key, val);
    return val;
  }
  set(key, val) {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.max) this.map.delete(this.map.keys().next().value);
    this.map.set(key, val);
  }
  get size() { return this.map.size; }
}
module.exports = { LRUCache };
