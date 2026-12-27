'use client';

import { useEffect, useState } from 'react';

export default function ContentCount() {
  const [totalContents, setTotalContents] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/content-count', { cache: 'no-store', signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Não foi possível consultar a API do TabNews.');
        return response.json();
      })
      .then(({ total }) => setTotalContents(total))
      .catch((error) => {
        if (error.name !== 'AbortError') setTotalContents('indisponível');
      });

    return () => controller.abort();
  }, []);

  return (
    <p className="content-count" aria-live="polite">
      {totalContents === null ? (
        'Consultando conteúdos publicados…'
      ) : (
        <>
          <strong>
            {typeof totalContents === 'number'
              ? totalContents.toLocaleString('pt-BR')
              : totalContents}
          </strong>{' '}
          conteúdos publicados no TabNews
        </>
      )}
    </p>
  );
}
