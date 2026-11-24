/// <reference path="../pb_data/types.d.ts" />

/**
 * Migracao 0159 - reabilita contas marcadas como 'failed' por engano.
 *
 * Entre 24/11/2026 o hook de enriquecimento tinha tres defeitos que marcavam toda
 * conta como 'failed' sem tentar de verdade:
 *   1. filtro invalido ("address_status ~ ''") e $app.countRecords inexistente;
 *   2. fonte ViaCEP inacessivel a partir do backend (connect: no route to host);
 *   3. so lia o CEP do texto livre `address`, ignorando o campo `cep` da conta.
 * Corrigidos os tres, as contas que ja tinham sido marcadas 'failed' continuariam fora
 * do pool (o pool exclui 'failed' para o lote terminar), e nunca seriam reprocessadas.
 *
 * Esta migracao devolve a 'partial' apenas as contas que TEM CEP preenchido, ou seja,
 * as que realmente tem dado para enriquecer. Contas sem CEP permanecem 'failed'.
 */

migrate(
  (app) => {
    var records = app.findRecordsByFilter(
      'factories',
      "address_status = 'failed' && cep != '' && is_deleted != true",
      '',
      0,
      0,
    )

    var reabilitados = 0
    for (var i = 0; i < records.length; i++) {
      var rec = records[i]
      rec.set('address_status', 'partial')
      app.save(rec)
      reabilitados++
    }

    console.log('[0159] contas com CEP devolvidas ao pool de enriquecimento: ' + reabilitados)
  },
  (app) => {
    // Rollback no-op: o enriquecimento recalcula o status de cada conta.
  },
)
