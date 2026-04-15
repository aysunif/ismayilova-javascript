const readline = require("readline");

const { checkNumber } = require("./src/number");
const { checkName } = require("./src/name");
const { getMultiplesOfThree } = require("./src/array");
const { isValidSequence } = require("./src/brackets");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log(`
=========================
 QA Automation Task
=========================
`);

console.log(`
Choose an option:
1 - Number check
2 - Name check
3 - Array processing
4 - Bracket validation
`);

rl.question("Select option (1-4): ", (option) => {
  if (!option) {
    console.log("Option cannot be empty");
    rl.close();
    return;
  }

  if (option === "1") {
    rl.question("Enter a number: ", (num) => {
      try {
        console.log(checkNumber(num));
      } catch (e) {
        console.log("Error:", e.message);
      }
      rl.close();
    });
  } else if (option === "2") {
    rl.question("Enter a name: ", (name) => {
      try {
        console.log(checkName(name));
      } catch (e) {
        console.log("Error:", e.message);
      }
      rl.close();
    });
  } else if (option === "3") {
    rl.question("Enter numbers (comma-separated): ", (input) => {
      try {
        if (!input.includes(",")) {
          throw new Error("Use comma-separated values (e.g. 1,2,3)");
        }

        const arr = input.split(",").map((n) => {
          const num = Number(n.trim());
          if (isNaN(num)) {
            throw new Error("Invalid number in array");
          }
          return num;
        });

        const result = getMultiplesOfThree(arr);

        if (result.length === 0) {
          console.log("No multiples of 3 found");
        } else {
          console.log("Multiples of 3:", result);
        }
      } catch (e) {
        console.log("Error:", e.message);
      }

      rl.close();
    });
  } else if (option === "4") {
    const sequence = "[((())()(())]]";
    const corrected = "[((())()(()))]";

    const result = isValidSequence(sequence);

    if (result) {
      console.log("Sequence is VALID");
    } else {
      console.log("Sequence is INVALID");
    }

    console.log("Given sequence:", sequence);
    console.log("Corrected sequence:", corrected);

    rl.close();
  } else {
    console.log("Invalid option");
    rl.close();
  }
});
