class HashMap {
  constructor(loadFactor = 0.75, initialCapacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = initialCapacity;
    this.size = 0;
    this.buckets = new Array(this.capacity);
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }
    
    return hashCode;
  }

  set(key, value) {
    const index = this.hash(key);
    
    // Check if bucket is empty
    if (!this.buckets[index]) {
      this.buckets[index] = [];
    }
    
    // Check if key already exists (update case)
    const bucket = this.buckets[index];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket[i].value = value;
        return;
      }
    }
    
    // Add new key-value pair
    bucket.push({ key, value });
    this.size++;
    
    // Check if we need to grow the buckets
    if (this.size / this.capacity > this.loadFactor) {
      this.grow();
    }
  }

  grow() {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.buckets = new Array(this.capacity);
    this.size = 0;
    
    // Rehash all entries
    for (const bucket of oldBuckets) {
      if (bucket) {
        for (const entry of bucket) {
          this.set(entry.key, entry.value);
        }
      }
    }
  }

  get(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    if (!bucket) {
      return null;
    }
    
    for (const entry of bucket) {
      if (entry.key === key) {
        return entry.value;
      }
    }
    
    return null;
  }

  has(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    if (!bucket) {
      return false;
    }
    
    for (const entry of bucket) {
      if (entry.key === key) {
        return true;
      }
    }
    
    return false;
  }

  remove(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    if (!bucket) {
      return false;
    }
    
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket.splice(i, 1);
        this.size--;
        return true;
      }
    }
    
    return false;
  }

  length() {
    return this.size;
  }

  clear() {
    this.buckets = new Array(this.capacity);
    this.size = 0;
  }

  keys() {
    const keysArray = [];
    
    for (const bucket of this.buckets) {
      if (bucket) {
        for (const entry of bucket) {
          keysArray.push(entry.key);
        }
      }
    }
    
    return keysArray;
  }

  values() {
    const valuesArray = [];
    
    for (const bucket of this.buckets) {
      if (bucket) {
        for (const entry of bucket) {
          valuesArray.push(entry.value);
        }
      }
    }
    
    return valuesArray;
  }

  entries() {
    const entriesArray = [];
    
    for (const bucket of this.buckets) {
      if (bucket) {
        for (const entry of bucket) {
          entriesArray.push([entry.key, entry.value]);
        }
      }
    }
    
    return entriesArray;
  }
}

module.exports = HashMap;
