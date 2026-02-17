var express = require("express");
var app = express();
app.get('/greeting',function(req,resp){
    resp.send("Hello from API");
});
app.get('/wish/:name',function(req,resp){
    var name = req.params.name;
    resp.send(`Hello ${name}`);
});

app.listen(3000,()=>console.log("API started listening"));