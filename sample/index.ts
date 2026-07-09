import Mini from "../src/app.js";

const app = new Mini();

app.get("/", async () => {});
app.listen(3000);
