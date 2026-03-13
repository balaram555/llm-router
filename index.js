const classify_intent = require("./classifier");
const route_and_respond = require("./router");

async function main() {

  const userMessage = process.argv.slice(2).join(" ");

  if (!userMessage) {
    console.log("Please provide a message.");
    return;
  }

  console.log("User Message:", userMessage);

  const intent = await classify_intent(userMessage);

  console.log("\nDetected Intent:", intent.intent);
  console.log("Confidence:", intent.confidence);

  const response = await route_and_respond(userMessage, intent);

  console.log("\nFinal Response:\n");
  console.log(response);

}

main();