import { createServer, Server } from "http";
import type { Handler, Middleware } from "./types/handler.js";

class Mini {
  private _middlewares: Middleware[] = [];
  private _server: Server | null = null;

  constructor() {}

  get(path: string, handler: Handler) {
    this._middlewares.push({
      path,
      handler,
    });
  }

  init(): Server {
    return createServer((req, res) => {
      for (const middleware of this._middlewares) {
        if (
          req.method?.toUpperCase() === "GET" &&
          req.url === middleware.path
        ) {
          res.writeHead(200, { "Content-Type": "text/plain" });
          res.end(`ok`);
        }
      }
    });
  }

  listen(port: number) {
    this._server = this.init();
    this._server.listen(port, () => {
      console.log(`Mini Server is listening at prot ${port} !!`);
      console.log(`http://localhost:${port}`);
    });
  }
}

export default Mini;
