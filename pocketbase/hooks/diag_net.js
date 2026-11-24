// pocketbase/hooks/diag_net.js
// Diagnóstico temporário: testa quais APIs de CEP respondem a partir do backend.
routerAdd(
  'GET',
  '/backend/v1/diag-net',
  (e) => {
    const alvos = [
      'https://brasilapi.com.br/api/cep/v2/76988010',
      'https://viacep.com.br/ws/76988010/json/',
      'https://cdn.apicep.com/file/apicep/76988-010.json',
      'https://nominatim.openstreetmap.org/search?q=Vilhena&format=json&limit=1',
    ]
    const out = []
    for (const url of alvos) {
      try {
        const r = $http.send({
          url,
          method: 'GET',
          timeout: 12,
          headers: { 'User-Agent': 'BlinkBiotech/1.0' },
        })
        out.push({ url, status: r.statusCode, amostra: String(r.raw || '').slice(0, 120) })
      } catch (err) {
        out.push({ url, status: 'ERRO', erro: String(err).slice(0, 140) })
      }
    }
    return e.json(200, { resultados: out })
  },
  $apis.requireAuth(),
)
