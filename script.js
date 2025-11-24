//your JS code here. If required.
const output = document.getElementById("output");

// Utility function to create delayed promises
function delay(value, time) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), time);
  });
}

// Step 1: Initial promise that resolves [1,2,3,4] after 3 seconds
delay([1, 2, 3, 4], 3000)
  .then((arr) => {
    // Step 2: Filter even numbers
    const evens = arr.filter((num) => num % 2 === 0);

    // Update UI after 1 sec
    return delay(evens, 1000);
  })
  .then((evens) => {
    output.innerHTML = evens; // Shows: 2,4

    // Step 3: Multiply even numbers by 2
    const multiplied = evens.map((num) => num * 2);

    // Update UI after 2 sec
    return delay(multiplied, 2000);
  })
  .then((finalArr) => {
    output.innerHTML = finalArr; // Shows: 4,8
  });
