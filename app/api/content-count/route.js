export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const response = await fetch(
      'https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1',
      { cache: 'no-store' },
    );

    if (!response.ok) {
      return Response.json({ error: 'A API do TabNews retornou um erro.' }, { status: 502 });
    }

    const total = response.headers.get('x-pagination-total-rows');
    if (total === null) {
      return Response.json({ error: 'A API não retornou o total de conteúdos.' }, { status: 502 });
    }

    return Response.json(
      { total: Number(total) },
      {
        headers: { 'Cache-Control': 'no-store, max-age=0' },
      },
    );
  } catch {
    return Response.json({ error: 'Não foi possível acessar a API do TabNews.' }, { status: 502 });
  }
}
