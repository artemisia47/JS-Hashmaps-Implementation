class HashMap{
    constructor(initialCapacity = 16, loadFactor = 0.75) {
        this.capacity = initialCapacity;
        this.loadFactor = loadFactor;
        this.size = 0;
        this.buckets = new Array(this.capacity).fill(null).map(()=>[]);
    }

    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }
        return hashCode;
    }

    resize() {
        const oldBuckets = this.buckets;
        this.capacity *= 2;
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
        this.size = 0;

        for (const bucket of oldBuckets) {
            for (const [key, value] of bucket) {
                this.set(key, value);
            }
        }

    }


    set(key, value) {
        if  (this.size / this.capacity >= this.loadFactor) {
            this.resize();
        }

        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket[i][1] = value;
                return;
            }
        }
        bucket.push([key, value]);
        this.size++;
    }


    get(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (const [k, v] of bucket) {
            if (k === key) return v;
        }
        return null;
    }

    has(key) {
        return this.get(key) !== null;
    }

    remove(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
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
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
        this.size = 0;
    }

    keys() {
        const keysArray = [];
        for (const bucket of this.buckets) {
            for (const [key] of bucket) {
                keysArray.push(key);
            }
        }
        return keysArray;
    }

    values() {
        const valuesArray = [];
        for (const bucket of this.buckets) {
            for (const [, value] of bucket) {
                valuesArray.push(value);
            }
        }
        return valuesArray;
    }

    entries() {
        const entriesArray = [];
        for (const bucket of this.buckets) {
            for (const [key, value] of bucket) {
                entriesArray.push([key, value]);
            }
        }
        return entriesArray;
    }
}

const test = new HashMap(16, 0.75);

test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log("Length before overwrite:", test.length());
console.log("Capacity before overwrite:", test.capacity);

test.set('apple', 'shiny red');
test.set('banana', 'ripe yellow');
test.set('dog', 'dark brown');

console.log("Length after overwrite:", test.length());
console.log("Capacity after overwrite:", test.capacity);

test.set('moon', 'silver');

console.log("Length after adding moon:", test.length());
console.log("Capacity after resize:", test.capacity);

test.set('moon', 'bright silver');
test.set('lion', 'kingly golden');

console.log("Length after overwrite post-resize:", test.length());
console.log("Moon value:", test.get('moon'));

console.log("Has apple?", test.has('apple'));
console.log("Get lion:", test.get('lion'));
console.log("Remove frog:", test.remove('frog'));
console.log("Length after remove:", test.length());

console.log("Keys:", test.keys());
console.log("Values:", test.values());
console.log("Entries:", test.entries());

test.clear();
console.log("Length after clear:", test.length());
console.log("Keys after clear:", test.keys());