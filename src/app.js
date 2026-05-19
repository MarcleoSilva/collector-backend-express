import user from "./routes/user.route.js";
import express from "express";
const app = express();
const PORT = 5001;


app.use("/user", user)

const server = app.listen(PORT, () => {
	console.log(`server running on ${PORT}`)
});
