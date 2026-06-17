import "dotenv/config";

import readline from "node:readline/promises";

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("Riverside Books Chatbot");
  console.log("Type your question or 'exit' to quit.\n");

  while (true) {
    const question = await rl.question("> ");

    if (question.trim().toLowerCase() === "exit") {
      break;
    }
    console.log(`Your question ${question}`);
  }

  rl.close();
}

main().catch((error) => {
  console.error("Application failed:", error);
  process.exit(1);
});
