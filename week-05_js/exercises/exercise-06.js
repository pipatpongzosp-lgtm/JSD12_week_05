// Exercise 6
// ----------
// GOAL: Set buttonLabel to "Out of Stock" when stock is 0,
//       and "Add to Cart" when stock is greater than 0.
// The ternary is syntactically correct but the logic is wrong.
// Find and fix the bug.

const stock = 0;

const buttonLabel = stock === 0 ? "Out of Stock" : "Add to Cart";
console.log(buttonLabel);

// Fix: เดิม ถ้าสต็อกมี ให้เติมของ แต่ว่าตอนนี้สต็อกไม่มี และอยากให้โชว์ว่าของหมดแล้ว แก้ที่เงื่อนไขให้พิจาณาเงื่อนไข เป็น === เพื่อเช็คว่า เป็น0 ไหม