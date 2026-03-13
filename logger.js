const fs = require("fs");

function logRoute(data) {

  const logEntry = JSON.stringify(data) + "\n";

  fs.appendFileSync("route_log.jsonl", logEntry);

}

module.exports = logRoute;