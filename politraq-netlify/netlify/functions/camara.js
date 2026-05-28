// netlify/functions/camara.js
// Proxy serverless para a API pública da Câmara dos Deputados
// Resolve CORS e adiciona cache de 5 minutos

exports.handler = async function (event) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  // Pega o path e os query params enviados pelo frontend
  // ex: /.netlify/functions/camara?path=deputados&itens=20
  const params = event.queryStringParameters || {};
  const path = params.path || 'deputados';
  const rest = { ...params };
  delete rest.path;

  const qs = new URLSearchParams(rest).toString();
  const url = `https://dadosabertos.camara.leg.br/api/v2/${path}${qs ? '?' + qs : ''}`;

  try {
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'PolitraQ/1.0 (transparencia-politica.com.br)',
      },
    });

    if (!response.ok) {
      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify({ error: 'Erro na API da Câmara', status: response.status }),
      };
    }

    const data = await response.json();
    return {
      statusCode: 200,
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Falha ao conectar com a API da Câmara', detail: err.message }),
    };
  }
};
