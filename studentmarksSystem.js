// 1. User Input
const learnerName = prompt("Enter learner name:");
const assessmentMark = Number(prompt("Enter assessment mark (out of 100):"));

// 2. Processing - store inputs + decision logic
let finalResult; 

if (assessmentMark >= 50) { 
  finalResult = "Pass";
} else {
  finalResult = "Fail";
}

// 3. Output - meaningful display
console.log(`=== Learner Result ===`);
console.log(`Learner name: ${learnerName}`);
console.log(`Mark obtained: ${assessmentMark}/100`);
console.log(`Final result: ${finalResult}`);