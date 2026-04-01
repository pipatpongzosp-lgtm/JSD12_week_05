// Exercise 4
// ----------
// GOAL: Apply a discount if the user is a member OR their cart total is over 500.
//       Otherwise log "No discount available."
// A non-member with a cart of 600 should get the discount, but currently they don't.
// Find and fix the bug.

const isMember = false;
const cartTotal = 600;

if (isMember && cartTotal > 500) {
  console.log("Discount applied!")
} else if(!isMember && cartTotal === 600){
  console.log("Discount applied")
}
else {
  console.log("not have discout")
};

/* Fix: แก้จาก && เป็น || เนื่องจากเงื่อนไขเดิม มันต้องเป็นสมาชิกได้ และซื้อของมากกว่า 500 บาท แต่โจทย์ เห็นว่าไม่จำเป็นต้องเป็นสมาชิก หากซื้อ600บาท ก็ควรได้ส่วนลด ถ้าใช้เงื่อนไข if else เช็คโดยตั้งเงื่อนไขเพิ่มเพราะจากตอนนี้เงื่อนไขมันไม่ครบ


*/
