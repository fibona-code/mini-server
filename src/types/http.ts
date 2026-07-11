import type { IncomingMessage, ServerResponse } from "http";

export type Method = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
export type Path = string;

export type MiniReq = IncomingMessage;
export type MiniRes = ServerResponse;
