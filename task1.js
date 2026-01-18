const assert = require("assert");

/**
 * Find kth largest number in array.
 *
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
const findKthLargest = (nums, k) => {
    if (!nums instanceof Array || nums.length < 0 || nums.length > 10 ** 5) {
        throw new Error(
            "Invalid input: nums must be an array with a length between 1 and 100,000."
        );
    }

    // remove duplicates
    nums = [...new Set(nums)];

    if (k <= 0 || k > nums.length) {
        throw new Error(
            "Invalid input: k must be between 1 and the length of nums."
        );
    }

    let index = nums.length - k;
    let left = 0;
    let right = nums.length - 1;

    while (left <= right) {
        let pivotIndex = partition(nums, left, right);

        if (pivotIndex === index) {
            console.log(`result: ${nums[pivotIndex]}`);
            return nums[pivotIndex];
        }

        if (pivotIndex < index) {
            left = pivotIndex + 1;
        } else {
            right = pivotIndex - 1;
        }
    }
};

/**
 * partition array
 *
 * @param {number[]} arr
 * @param {number} left
 * @param {number} right
 */
const partition = (arr, l, r) => {
    let pivot = arr[r];
    let index = l;

    for (let i = l; i < r; i++) {
        if (arr[i] < pivot) {
            swap(arr, i, index);
            index++;
        }
    }

    swap(arr, index, r);
    return index;
};

/**
 * swap values
 */
const swap = (arr, i, j) => {
    let tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
};

/*
  Complexity:
  avg O(n)
  space O(1)
*/

try {
    assert.strictEqual(findKthLargest([12, 8, 10, 3, 5, 16], 2), 12);
    assert.strictEqual(findKthLargest([29, 15, 32, 29, 12, 8, 17, 45, 8], 4), 17);
    assert.strictEqual(findKthLargest([13, 13, 7, 1, 18], 3), 7);
    assert.strictEqual(findKthLargest([12, 4], 2), 4);
    assert.strictEqual(findKthLargest([15, 27, 9, 53, 1], 1), 53);

    console.log("All test cases pass");
} catch (e) {
    console.error(e.message);
}
