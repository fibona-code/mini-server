import Mini from "../src/app.js";

const app = new Mini();

app.use(async (req, res, next) => {
  console.log("before");
  await next();
  console.log("after");
});
app.get("/", async (req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(`ok`);
});
app.listen(3000);
