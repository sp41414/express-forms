const express = require('express')
const path = require('path')
const usersRouter = require("./routes/usersRouter");
const app = express()

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use("/", usersRouter);

const PORT = 3000;
app.listen(PORT, (error) => {
	if (error) throw error
	console.log("App listening on port ", PORT)
})
