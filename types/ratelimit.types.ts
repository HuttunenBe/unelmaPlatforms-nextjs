
export interface RequestData {
  count: number;
  firstRequest: number;
}

export type RatelimitHandler = (req: Request) => Promise<Response>;
