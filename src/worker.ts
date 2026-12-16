export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      const payload = {
        status: 'ok',
        service: 'pi-sumulige',
        domain: 'pi.sumulige.com',
        timestamp: new Date().toISOString(),
      };
      console.log(
        JSON.stringify({
          level: 'info',
          event: 'health_check',
          path: url.pathname,
          cf_ray: request.headers.get('cf-ray') ?? 'local',
        })
      );
      return new Response(JSON.stringify(payload), {
        status: 200,
        headers: {
          'content-type': 'application/json; charset=utf-8',
          'cache-control': 'no-store',
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
