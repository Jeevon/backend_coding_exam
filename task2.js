const assert = require("assert");

/**
 * Class node for doubly linked list
 */
class Node {
    constructor({ key, value, ttl = null }) {
        this.key = key;
        this.value = value;
        this.expireAt = ttl ? Date.now() + ttl : null; // timestamp in ms
        this.prev = null;
        this.next = null;
    }
}

/**
 * LRU cache with TTL
 */
class LRUCache {
    /**
    * @constructor
    * @param {number} capacity - capacity of the cache.
    */
    constructor(capacity) {
        if (!Number.isInteger(capacity) || capacity < 1)
            throw new Error("Invalid input: capacity must be a positive integer.");
        this.capacity = capacity;
        this.map = new Map();
        this.head = new Node({});
        this.tail = new Node({});
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    addNode({ key, value, ttl = null }) {
        let node = new Node({ key, value, ttl });
        this.map.set(key, node);
        node.prev = this.head;
        node.next = this.head.next;
        this.head.next.prev = node;
        this.head.next = node;
    }

    removeNode(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    put(key, value, ttl = null) {
        const nowInMs = Date.now();
        let node = this.map.get(key);
        let expiration = ttl ? nowInMs + ttl : null;

        if (node) {
            node.value = value;
            node.expireAt = expiration;
            this.removeNode(node);
            this.addNode({ key, value, ttl });
        } else {
            if (this.map.size >= this.capacity) {
              let leastUsedNode = this.tail.prev;
              this.removeNode(leastUsedNode);
              this.map.delete(leastUsedNode.key);
            }
            this.addNode({ key, value, ttl });
        }
    }

    get(key) {
        const nowInMs = Date.now();
        let node = this.map.get(key);
        if (!node) return null;

        if (node.expireAt && nowInMs > node.expireAt) {
            this.removeNode(node);
            this.map.delete(key);
            return null;
        }

        this.addNode({ key: node.key, value: node.value, ttl: node.expireAt ? node.expireAt - nowInMs : null });
        return node.value;
    }
}

try {
    let cache1 = new LRUCache(2);
    cache1.put(1, 1);
    cache1.put(2, 2);
    cache1.put(1, 10);
    assert.strictEqual(cache1.get(1), 10);
    console.log(`test result 1: ${cache1.get(1)}`);

    let cache2 = new LRUCache(1);
    cache2.put(1, 1);
    assert.strictEqual(cache2.get(1), 1);
    console.log(`test result 2: ${cache2.get(1)}`);
    cache2.put(2, 2);
    assert.strictEqual(cache2.get(1), null);
    console.log(`test result 3: ${cache2.get(1)}`);
    assert.strictEqual(cache2.get(2), 2);
    console.log(`test result 4: ${cache2.get(2)}`);

    const sampleValue = 'expires in 3 seconds'
    cache2.put(3, sampleValue, 3000); // TTL 3000ms
    console.log(`test result 5: ${cache2.get(3)}`);

    assert.strictEqual(cache2.get(3), sampleValue);
    setTimeout(() => {
        assert.strictEqual(cache2.get(3), null); // expired
    console.log(`test result 6: ${cache2.get(3)}`);
    }, 4000);

} catch (e) {
    console.error(e.message);
}
