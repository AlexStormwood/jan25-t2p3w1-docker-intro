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


app.listen(3000, () => {
    console.log("Server is running!");
});