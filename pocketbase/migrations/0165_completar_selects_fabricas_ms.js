/// <reference path="../pb_data/types.d.ts" />

/**
 * Migracao 0165: completa os campos de select que a 0164 deixou vazios
 * (profile_type, animalSpecies, priority, focusLevel) nas 13 fabricas do MS.
 *
 * A 0164 gravou nome, CNPJ, endereco, telefone e observacoes corretamente, mas os
 * campos de select com valor vindo de array nao persistiram. Aqui os valores sao
 * escritos explicitamente por CNPJ.
 */

migrate(
  (app) => {
    // [cnpj, profile_type, animalSpecies, priority, focusLevel]
    var AJUSTES = [
      ['15565260000181', 'Indústria', 'Ruminantes', 'High', '9'],
      ['00790872000109', 'Indústria', 'Ruminantes', 'High', '9'],
      ['11544478000107', 'Indústria', 'Ruminantes', 'High', '8'],
      ['08201770000104', 'Integradora', 'Aves', 'High', '8'],
      ['13969809000178', 'Indústria', 'Ruminantes', 'Medium', '7'],
      ['12614560000115', 'Indústria', 'Ruminantes', 'Medium', '7'],
      ['70363650000187', 'Cooperativas', 'Ruminantes', 'Medium', '7'],
      ['15417629000109', 'Indústria', 'Ruminantes', 'Medium', '7'],
      ['37539061000131', 'Indústria', 'Ruminantes', 'Medium', '7'],
      ['05634999000144', 'Indústria', 'Ruminantes', 'Medium', '6'],
      ['01131224000103', 'Indústria', 'Ruminantes', 'Medium', '6'],
      ['24628208000118', 'Indústria', 'Ruminantes', 'Medium', '5'],
      ['02991136000136', 'Distribuidores', 'Multiespécies', 'Low', '5'],
    ]

    var ok = 0
    for (var i = 0; i < AJUSTES.length; i++) {
      var a = AJUSTES[i]
      var achados = app.findRecordsByFilter(
        'factories',
        'cnpj = {:cnpj} && ultima_edicao_origem = {:o} && is_deleted != true',
        '',
        1,
        0,
        { cnpj: a[0], o: 'excel' },
      )
      if (!achados || achados.length === 0) {
        console.log('[0165] nao achou ' + a[0])
        continue
      }
      var rec = achados[0]
      rec.set('profile_type', [a[1]])
      rec.set('animalSpecies', [a[2]])
      rec.set('priority', [a[3]])
      rec.set('focusLevel', a[4])
      if (a[1] === 'Integradora') rec.set('grupo_cliente', 'Produtores Diretos')
      app.save(rec)
      ok++
    }
    console.log('[0165] ajustadas ' + ok + ' de ' + AJUSTES.length)
  },
  (app) => {
    // Nada a desfazer: apenas limpa os campos que esta migracao preencheu.
    var CNPJS = [
      '15565260000181',
      '00790872000109',
      '11544478000107',
      '08201770000104',
      '13969809000178',
      '12614560000115',
      '70363650000187',
      '15417629000109',
      '37539061000131',
      '05634999000144',
      '01131224000103',
      '24628208000118',
      '02991136000136',
    ]
    for (var i = 0; i < CNPJS.length; i++) {
      var achados = app.findRecordsByFilter('factories', 'cnpj = {:c}', '', 1, 0, { c: CNPJS[i] })
      if (achados && achados.length > 0) {
        var r = achados[0]
        r.set('profile_type', [])
        r.set('animalSpecies', [])
        r.set('priority', [])
        app.save(r)
      }
    }
  },
)
