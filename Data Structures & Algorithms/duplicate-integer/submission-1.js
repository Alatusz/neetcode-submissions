class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const sortNums = nums.sort((a, b) => a - b);

        const newArray = [];

        for (const num of sortNums) {
            if(newArray.includes(num)){
                return true
            } else {
                newArray.push(num)
            }
        }

        return false;
    }
}
