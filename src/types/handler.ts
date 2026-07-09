export type Handler = () => Promise<void>;

export type Middleware = {
  path: string;
  handler: Handler;
};
