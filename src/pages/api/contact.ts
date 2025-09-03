import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.formData();
    const payload: Record<string, any> = {};
    data.forEach((v, k) => (payload[k] = v));

    const formspree = import.meta.env.FORMSPREE_ENDPOINT;
    if (formspree) {
      const res = await fetch(formspree, { method: 'POST', body: data });
      if (!res.ok) throw new Error('Formspree failed');
      return new Response(JSON.stringify({ ok: true }));
    }

    // TODO: add SMTP path if needed
    return new Response(JSON.stringify({ ok: true }));
  } catch (e: any) {
    return new Response(JSON.stringify({ ok: false, error: e?.message || 'Unknown error' }), { status: 500 });
  }
};