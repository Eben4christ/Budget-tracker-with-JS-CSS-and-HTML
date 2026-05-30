// Save a value
localStorage.setItem("username", "TechStudent");
// Retrieve it
const name = localStorage.getItem("username");
console.log(name); // Output: TechStudent

// Save a value
localStorage.setItem("username", "TechStudent");
// Retrieve it
const name1 = localStorage.getItem("username");
console.log(name1); // Output: TechStudent
// Save a number (note: stored as string)
localStorage.setItem("age", 16);
const myAge = localStorage.getItem("age");
console.log(myAge); // Output: "16" (string!)
console.log(typeof myAge); // Output: string
// Convert back to a number
const ageNumber = Number(localStorage.getItem("age"));
console.log(ageNumber + 1); // Output: 17

// Remove a specific key
localStorage.setItem("tempData", "remove me");
console.log(localStorage.getItem("tempData")); // "remove me"

localStorage.removeItem("tempData");
console.log(localStorage.getItem("tempData")); // null

// Remove ALL localStorage data (use with caution!)
localStorage.setItem("key1", "value1");
localStorage.setItem("key2", "value2");
//localStorage.clear();
console.log(localStorage.length); // 0

function getStoredTheme() {
const theme = localStorage.getItem("theme");
// getItem returns null if the key doesn't exist
if (theme === null) {
console.log("No theme saved. Using default.");
return "light"; // fallback
}
return theme;
}
// First run (nothing saved yet)
console.log(getStoredTheme()); // "light"
// Save a theme, then retrieve
localStorage.setItem("theme", "dark");
console.log(getStoredTheme()); // "dark"

// ─── Example 4: JSON.stringify ──────────────────────────────────
const student = {
    name: "Amara",
age: 17,
subjects: ["Math", "JavaScript", "Design"],
graduated: false
};
// Convert to a JSON string
const jsonString = JSON.stringify(student);
console.log(jsonString);
// Output: {"name":"Amara","age":17,"subjects":["Math","JavaScript","Design"],"graduated":false}
console.log(typeof jsonString); // string
// Now we can safely store it
localStorage.setItem("student", jsonString);

// ── Stringify an array ─────────────────────────────────────────
const colours = ["teal", "navy", "gold"];
localStorage.setItem("colours", JSON.stringify(colours));
console.log(localStorage.getItem("colours")); // '["teal","navy","gold"]'
