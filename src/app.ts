import { createServer, Server } from "http";
import type { Handler, Route } from "./types/route.js";

class Mini {
  private _routes: Route[] = [];

  private createServer(): Server {
    return createServer(async (req, res) => {
      for (const route of this._routes) {
        if (req.method?.toUpperCase() === "GET" && req.url === route.path) {
          await route.handler(req, res);
        }
      }
    });
  }

  get(path: string, handler: Handler) {
    this._routes.push({
      method: "GET",
      path,
      handler,
    });
  }

  listen(port: number) {
    const server = this.createServer();
    server.listen(port, () => {
      console.log(`Mini Server is listening at prot ${port} !!`);
      console.log(`http://localhost:${port}`);
    });
  }
}

export default Mini;
