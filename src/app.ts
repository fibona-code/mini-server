import { createServer, IncomingMessage, Server, ServerResponse } from "http";
import type { Middleware, NextFunction, Route } from "./types/route.js";

class Mini {
  private _stack: (Route | Middleware)[] = [];

  private createServer(): Server {
    const handler = async (req: IncomingMessage, res: ServerResponse) => {
      const createNext = (index: number): NextFunction => {
        for (let i = index; i < this._stack.length; i++) {
          const target = this._stack[i]!;

          if (typeof target === "function") {
            return async () => {
              const next = createNext(i + 1);
              target(req, res, next);
            };
          }

          if (
            target.method === req.method?.toUpperCase() &&
            target.path === req.url
          ) {
            return async () => {
              const next = createNext(i + 1);
              target.handler(req, res, next);
            };
          }
        }

        return () => {};
      };

      const next = createNext(0);
      await next();
    };

    return createServer(handler);
  }

  use(middleware: Middleware) {
    this._stack.push(middleware);
  }

  get(path: string, handler: Middleware) {
    this._stack.push({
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
