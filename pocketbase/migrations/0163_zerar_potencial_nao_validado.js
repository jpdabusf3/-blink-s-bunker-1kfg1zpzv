/// <reference path="../pb_data/types.d.ts" />

/**
 * Migracao 0163 - tira do numero o potencial das 34 contas nao validadas.
 *
 * A 0162 marcou as 34 contas com `potencial_status = 'nao_validado'`, mas
 * deixou o `potentialValue` intacto. O rotulo sozinho nao muda nenhum total:
 * todo relatorio que soma esse campo (planilha da carteira, tabelas do app,
 * listas de fabricas) continua exibindo os R$ 62,8 mi.
 *
 * Esta migracao zera o `potentialValue` dessas 34 contas para que o numero
 * pare de entrar nas somas, e guarda o valor original em
 * `potencial_nao_validado_valor` — nada e perdido, e o valor pode ser
 * restaurado ou confirmado depois.
 *
 * Vale para o realizado: nenhuma das 34 tem faturamento na Matriz de Vendas
 * 2026. Se alguma for qualificada em campo, basta preencher o potencial de
 * novo e trocar o status para 'validado'.
 *
 * Rollback: devolve o valor guardado e limpa o campo.
 */

migrate(
  (app) => {
    // 1) guarda o valor original
    const col = app.findCollectionByNameOrId('factories')
    if (!col.fields.getByName('potencial_nao_validado_valor')) {
      col.fields.add(new NumberField({ name: 'potencial_nao_validado_valor' }))
      app.save(col)
    }

    // 2) copia o valor para a coluna de guarda
    app
      .db()
      .newQuery(
        'UPDATE factories SET potencial_nao_validado_valor = potentialValue ' +
          "WHERE potencial_status = 'nao_validado' AND potencial_nao_validado_valor = 0",
      )
      .execute()

    // 3) zera o valor que entra nas somas
    app
      .db()
      .newQuery(
        'UPDATE factories SET potentialValue = 0 ' +
          "WHERE potencial_status = 'nao_validado' AND potentialValue != 0",
      )
      .execute()

    // 4) confere
    var restou = app.findRecordsByFilter(
      'factories',
      "potencial_status = 'nao_validado' && potentialValue != 0",
      '',
      0,
      0,
    )
    var guardado = 0
    var marcadas = app.findRecordsByFilter(
      'factories',
      "potencial_status = 'nao_validado'",
      '',
      0,
      0,
    )
    for (var i = 0; i < marcadas.length; i++) {
      guardado += marcadas[i].getFloat('potencial_nao_validado_valor')
    }
    console.log(
      '[0163] contas nao_validadas: ' +
        marcadas.length +
        ' | valor guardado: R$ ' +
        guardado.toFixed(2) +
        ' | ainda com valor no potencial: ' +
        restou.length,
    )
  },
  (app) => {
    // Rollback: devolve o valor guardado
    app
      .db()
      .newQuery(
        'UPDATE factories SET potentialValue = potencial_nao_validado_valor ' +
          "WHERE potencial_status = 'nao_validado' AND potencial_nao_validado_valor > 0",
      )
      .execute()

    app
      .db()
      .newQuery(
        'UPDATE factories SET potencial_nao_validado_valor = 0 ' +
          "WHERE potencial_status = 'nao_validado'",
      )
      .execute()

    const col = app.findCollectionByNameOrId('factories')
    const f = col.fields.getByName('potencial_nao_validado_valor')
    if (f) col.fields.removeById(f.id)
    app.save(col)
  },
)
