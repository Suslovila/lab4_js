class TreeNode<K, V> {
    constructor(
        public key: K,
        public value: V,
        public left: TreeNode<K, V> | null = null,
        public right: TreeNode<K, V> | null = null
    ) {}
}

class BinarySearchTree<K, V> {
    private root: TreeNode<K, V> | null = null;

    insert(key: K, value: V): void {
        const newNode = new TreeNode(key, value);
        if (this.root === null) {
            this.root = newNode;
            return;
        }
        this.insertNode(this.root, newNode);
    }

    private insertNode(current: TreeNode<K, V>, newNode: TreeNode<K, V>): void {
        if (newNode.key < current.key) {
            if (current.left === null) {
                current.left = newNode;
            } else {
                this.insertNode(current.left, newNode);
            }
        } else if (newNode.key > current.key) {
            if (current.right === null) {
                current.right = newNode;
            } else {
                this.insertNode(current.right, newNode);
            }
        } else {
            current.value = newNode.value;
        }
    }

    search(key: K): V | null {
        const node = this.searchNode(this.root, key);
        return node ? node.value : null;
    }

    private searchNode(current: TreeNode<K, V> | null, key: K): TreeNode<K, V> | null {
        if (current === null) {
            return null;
        }
        if (key < current.key) {
            return this.searchNode(current.left, key);
        } else if (key > current.key) {
            return this.searchNode(current.right, key);
        } else {
            return current;
        }
    }

    update(key: K, newValue: V): boolean {
        const node = this.searchNode(this.root, key);
        if (node) {
            node.value = newValue;
            return true;
        }
        return false;
    }

    delete(key: K): boolean {
        const result = this.deleteNode(this.root, key);
        if (result === null) {
            return false;
        }
        this.root = result;
        return true;
    }

    private deleteNode(current: TreeNode<K, V> | null, key: K): TreeNode<K, V> | null {
        if (current === null) {
            return null;
        }

        if (key < current.key) {
            current.left = this.deleteNode(current.left, key);
            return current;
        } else if (key > current.key) {
            current.right = this.deleteNode(current.right, key);
            return current;
        } else {
            if (current.left === null && current.right === null) {
                return null;
            }
            if (current.left === null) {
                return current.right;
            }
            if (current.right === null) {
                return current.left;
            }
            const minRight = this.findMinNode(current.right);
            current.key = minRight.key;
            current.value = minRight.value;
            current.right = this.deleteNode(current.right, minRight.key);
            return current;
        }
    }

    private findMinNode(node: TreeNode<K, V>): TreeNode<K, V> {
        let current = node;
        while (current.left !== null) {
            current = current.left;
        }
        return current;
    }

    height(): number {
        return this.calculateHeight(this.root);
    }

    private calculateHeight(node: TreeNode<K, V> | null): number {
        if (node === null) {
            return 0;
        }
        const leftHeight = this.calculateHeight(node.left);
        const rightHeight = this.calculateHeight(node.right);
        return Math.max(leftHeight, rightHeight) + 1;
    }
}

const tree = new BinarySearchTree<number, string>();

tree.insert(10, "Value 10");
tree.insert(5, "Value 5");
tree.insert(15, "Value 15");
tree.insert(3, "Value 3");
tree.insert(7, "Value 7");

console.log(tree.search(7));
console.log(tree.search(99));

tree.update(7, "Updated Value 7");
console.log(tree.search(7));

console.log(tree.height());

tree.delete(5);
console.log(tree.search(5));
console.log(tree.height());