/*import type { RatelimitHandler, RequestData } from '@/types/ratelimit.types';

const ratelimit = (limit: number, interval: number) => {
  const requests = new Map<string, RequestData>();

  return (handler: RatelimitHandler) => async (req: Request) => {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';

    if (!requests.has(ip)) {
      requests.set(ip, { count: 0, firstRequest: Date.now() });
    }

    const data = requests.get(ip)!;

    if (Date.now() - data.firstRequest > interval) {
      data.count = 0;
      data.firstRequest = Date.now();
    }

    data.count += 1;

    if (data.count > limit) {
      return new Response(
        JSON.stringify({ message: 'Too many requests, try again later.' }),
        { status: 429 },
      );
    }

    requests.set(ip, data);

    return handler(req);
  };
};

export default ratelimit;
*/