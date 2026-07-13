const express = require("express");
const app = express();

console.log("Hello, world!");

app.get("/", (request, response) => {
    console.log("Request received!");
    response.json({
        message:"Hello, world! Server works!"
    });
});

app.get("/health", (request, response) => {
    // Super short and simple route for healthcheck to easily process
    response.status(200).json({"status":"ok"});
});

app.get("/ready", (request, response) => {
    // if shutdown is true, server is not ready
    if (shutdown == true){
        response.json({status:false})
    } else {
        response.json({status:true})
    }
    // else server is ready
})


// NodeJS process lifecycle management helpers

// Functions can check if this is true or false before proceeding
// and when we specifically want to close, set this to true
// so we don't accidentally start doing something important
// while we're trying to close down
let shuttingDown = false;

function shutdown(activatingSignal){
    // Begin the shutdown process ASAP
    shuttingDown = true;

    console.log("Server shutdown initiated! Initiated from signal: " + activatingSignal);

    // app.close
    // This is us manually and nicely closing the server up:
    server.close( async () => {
        // server shutdown specifics will happen here
        // e.g. closing the database connection
        // e.g. cancelling or pausing large file uploads

        console.log("Server has finished shutting down!");
        process.exit(0);
    });

    // Fallback option to forcibly close the server is the nice closing above fails for some reason:
    setTimeout(() => process.exit(1), 25_000).unref()
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));























// Save app.listen()'s result as a variable
// so we can do things like manually close the server
const server = app.listen(3000, () => {
    console.log("Server is running!");
});