// Exercise 3
// ----------
// GOAL: Log "Proceed to checkout" if the user is logged in.
//       Log "Please log in first." if the user is NOT logged in.
// When isLoggedIn is false, nothing is logged at all. Fix the code.

const isLoggedIn = false;

if (isLoggedIn === false) {
  console.log("Proceed to checkout");
}
else {
  console.log("Please log in first.");
}

// Fix: เพิ่มเงื่อนไข else เนื่องจากตอนนี้ สถานะล็อคอินเป็น false แต่ if จะเช็คเฉพาะเงื่อนไขที่เป็นจริงเท่านั้น แต่ถ้าเราเปรียบเทียบค่าด้วย การใช้ == ,=== มันจะทำการเปรียบเทียบข้อมูล ว่าตรงกับค่าที่ตั้งมาไหม ซึ่งมันตรงกัน จึงได้ค่า เป็นข้อแรกเหมือนกัน


