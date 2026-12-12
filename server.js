import express from "express"
import path from "path"
import bmiRouter from "./routes/bmiRoutes.js"

const app = express();
const port = 3000;

app.use(express.static(path.join(import.meta.dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/", bmiRouter);

app.listen(port, () => {
	console.log(`Listening on port ${port}`);
});