// Scope troubleshooting — corrected version.
let accountBalance = 1000;

function updateBalance() {
  let deposit = 500;

  {
    let bonus = 200;
    accountBalance = accountBalance + deposit + bonus;
    console.log("Inside Block:", accountBalance);
    console.log("Bonus:", bonus);
  }

  console.log("Inside Function:", accountBalance);
  console.log("Deposit:", deposit);
  // console.log("Bonus:", bonus); // ReferenceError: bonus is block-scoped.
}

updateBalance();

console.log("Global Balance:", accountBalance);
// console.log("Deposit:", deposit); // ReferenceError: deposit is function-scoped.

// 1. The original statements printing bonus outside the block and deposit
//    outside the function cause ReferenceErrors.
// 2. accountBalance is declared in an outer scope accessible inside the function.
// 3. deposit is declared inside updateBalance, so it is unavailable globally.
// 4. bonus is declared with let inside the inner block.
// 5. Both invalid accesses are commented out; the function is retained.
// 6. The final balance is 1000 + 500 + 200 = 1700.
