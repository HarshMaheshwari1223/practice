const express = require("express");
const app = express();
app.get("/",(req,res)=> { 
    res.send("<h2>Welcome to express js</h2>");
})

app.listen(3000,(error)=> {
    if(error)
    {
        console.log(error)
    }
    console.log("express server running on localhost 3000")

})