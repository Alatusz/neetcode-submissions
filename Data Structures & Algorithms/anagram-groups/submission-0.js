class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        // สร้างกล่องเก็บข้อมูล
        const Locker = new Map();

        for (let i = 0; i < strs.length; i++) {
            // วนลูปหยิบคำใน Array (strs) ออกมาทีละคำ
            const word = strs[i];

            // แยกตัวอักษร → เรียง A-Z → รวมกลับเป็นคำ เพื่อเอามาทำเป็น ป้ายชื่อช่อง
            const sortedString = word.split("").sort().join("");

            // ถ้าในตู้ มีป้ายชื่อช่องนี้อยู่แล้ว ให้เปิดช่องนั้น (get) แล้วเอาคำใหม่ยัดต่อท้ายเข้าไปใน Array เดิม
            if (Locker.has(sortedString)) {
                Locker.get(sortedString).push(word);
            } else {
                Locker.set(sortedString, [word]);
            }
        }

        // คืนค่า Array เอาแค่ Values Key ไม่ต้อง
        return Array.from(Locker.values());
    }
}
