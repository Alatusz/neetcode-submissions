class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length === t.length) {
            const dataA = s.split("").sort().join("");

            const dataB = t.split("").sort().join("");

            const result = dataA === dataB;

            return result;
        }

        return false;
    }
}
