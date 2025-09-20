const express = require("express");
const app = express();


app.get("/getcookies", (req, res) => {
    res.cookie("greet", "hello");
    res.cookie("origin", "India");
    res.send("Sent you some cookies!");
});
