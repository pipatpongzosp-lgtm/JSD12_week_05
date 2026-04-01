// Exercise 1
// ----------
// GOAL: Log "In stock" if stockStatus is "available", otherwise log "Out of stock".
// There is one bug on the if condition line. Find and fix it.

const stockStatus = "availble";

if (stockStatus === "availble") {
  console.log("In stock");
} else {
  console.log("Out of stock");
}

// Fix:=== เพราะว่า ข้อนี้มันเป็นเช็คค่า และ availble เขียนผิดตอนแรก AI ช่วยชี้ จุดนี้เน้นความถูกต้อง ครบถ้วน
