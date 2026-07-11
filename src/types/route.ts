import type { Method, MiniReq, MiniRes, Path } from "./http.js";

export type NextFunction = () => Promise<void> | void;

export type Middleware = (
  req: MiniReq,
  res: MiniRes,
  next: NextFunction,
) => Promise<void> | void;

export type Route = {
  method: Method;
  path: Path;
  handler: Middleware;
};
