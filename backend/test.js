const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://vykrishna2006_db_user:7EHGntlmLxsC9ZtD@cluster0.djzgwjv.mongodb.net/pulsevera?retryWrites=true&w=majority&appName=Cluster0")
.then(() => {
    console.log("Connected");
    process.exit();
})
.catch(err => {
    console.error(err);
});