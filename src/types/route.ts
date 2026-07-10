import type { IncomingMessage, ServerResponse } from "http";

export type Method = string;
export type Path = string;

export type MiniReq = IncomingMessage;
export type MiniRes = ServerResponse;

export type Handler = (req: MiniReq, res: MiniRes) => Promise<void>;

export type Route = {
  method: Method;
  path: Path;
  handler: Handler;
};
