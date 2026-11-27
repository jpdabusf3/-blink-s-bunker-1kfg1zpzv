/// <reference path="../pb_data/types.d.ts" />

/**
 * Migracao 0162 - marca o potencial nao validado da carteira.
 *
 * Contexto: ao auditar a coluna "Potencial (R$)" da planilha da carteira
 * (27/11/2026) ficou provado que ela e copia literal do campo
 * `factories.potentialValue` e que 34 contas concentram R$ 62.841.567,00
 * (96,9% do total) com cadastro placeholder: telefone 65 9999-0000 /
 * 66 9999-0000, contato "Contato X" e nenhum e-mail. Nenhuma delas aparece
 * na Matriz de Vendas 2026 (realizado), ou seja, o valor nunca foi
 * confirmado por visita, proposta ou faturamento.
 *
 * O que esta migracao faz:
 *  1. cria o campo `potencial_status` (select) com:
 *       validado            -> valor confirmado por alguem de campo
 *       nao_validado        -> valor lancado, sem lastro (caso destas 34)
 *       a_levantar          -> valor zerado, potencial ainda nao estimado
 *  2. cria o campo `potencial_validado_em` (date) para registrar quando
 *     alguem confirmar o valor (fica vazio nestas 34);
 *  3. marca as 34 contas como `nao_validado` e grava a explicacao em
 *     `observacoes`, sem apagar o potentialValue original.
 *
 * O potentialValue NAO e alterado: o dado original continua rastreavel.
 * O que muda e o rotulo, para que relatorios e dashboards possam separar
 * potencial com lastro de potencial declarado.
 *
 * Rollback: limpa o rotulo e as observacoes gravadas e remove os campos.
 */

const CONTAS_NAO_VALIDADAS = [
  'r7urack5063k68c',
  'p5btfct0c0c3nrj',
  '22o2qbq3uxdym1m',
  'dr159ju76z8y1ur',
  'maexyk4jrituctg',
  'sk5ic2869ffnl7q',
  'xg5a84x0klynexg',
  '1b06cuyxw9rff7k',
  'n1ls0r96lulxdhu',
  's06sweq0e9gtsm0',
  'i9hi5w2leivr6bm',
  'tin52t7wsehrwer',
  'vr4hwc7o771tpt1',
  'ys00nt6s2t0hqxj',
  'pz4z6z61fg5t19k',
  '3xyeuzpw38t4v7b',
  '6e00q7tglo6fnpw',
  't1loy70y63d8p8a',
  'gtxfocvazfx97ke',
  'sav0cd98kljz9zj',
  'fgllchs1any67i5',
  'd3cay06cqek6qcv',
  'e1q8vy43mm4nccu',
  'uj7697y8619j5i5',
  'l6vlthdy8h5tqdj',
  'npbuy1kmracvvi4',
  'mfp22ezk0og8sfy',
  'vwa971sbaqplb7i',
  '74clvq1oh8bbk8v',
  '0y156euzx7may7r',
  '01pz27i5dnphd6c',
  'tsqhhzr9uql50t2',
  'urvhseigyg0ptnb',
  'h0q7jgxgvua4opk',
]

const MARCA_OBS = '[Potencial não validado] '

const MOTIVO =
  'valor importado em massa, sem contato verificável (telefone e contato genéricos) ' +
  'e sem faturamento na matriz de 2026. Confirmar em campo antes de usar em previsão.'

migrate(
  (app) => {
    // 1) campos novos
    const col = app.findCollectionByNameOrId('factories')

    if (!col.fields.getByName('potencial_status')) {
      col.fields.add(
        new SelectField({
          name: 'potencial_status',
          values: ['validado', 'nao_validado', 'a_levantar'],
          maxSelect: 1,
        }),
      )
    }

    if (!col.fields.getByName('potencial_validado_em')) {
      col.fields.add(new DateField({ name: 'potencial_validado_em' }))
    }

    app.save(col)

    // 2) marca as contas
    var marcadas = 0
    var ausentes = 0
    for (var i = 0; i < CONTAS_NAO_VALIDADAS.length; i++) {
      var id = CONTAS_NAO_VALIDADAS[i]
      try {
        var rec = app.findRecordById('factories', id)
        rec.set('potencial_status', 'nao_validado')

        // nao duplica a marca se a migracao rodar de novo
        var obs = rec.getString('observacoes') || ''
        if (obs.indexOf(MARCA_OBS) < 0) {
          rec.set('observacoes', obs ? MARCA_OBS + MOTIVO + ' | ' + obs : MARCA_OBS + MOTIVO)
        }

        app.save(rec)
        marcadas++
      } catch (e) {
        ausentes++
        console.log('[0162] conta nao encontrada: ' + id + ' - ' + e)
      }
    }

    // 3) zera o potencial das que estao com valor 0 -> a_levantar
    var aLevantar = 0
    var zeradas = app.findRecordsByFilter(
      'factories',
      'potentialValue <= 0 && potencial_status = "" && is_deleted != true',
      '',
      0,
      0,
    )
    for (var j = 0; j < zeradas.length; j++) {
      var r = zeradas[j]
      r.set('potencial_status', 'a_levantar')
      app.save(r)
      aLevantar++
    }

    console.log('[0162] marcadas nao_validado: ' + marcadas + ' | ausentes: ' + ausentes)
    console.log('[0162] marcadas a_levantar (potencial zero): ' + aLevantar)
  },
  (app) => {
    // Rollback: desfaz os rotulos e as observacoes gravadas
    var todos = app.findRecordsByFilter('factories', 'potencial_status != ""', '', 0, 0)
    for (var i = 0; i < todos.length; i++) {
      var rec = todos[i]
      rec.set('potencial_status', '')
      rec.set('potencial_validado_em', '')

      var obs = rec.getString('observacoes') || ''
      if (obs.indexOf(MARCA_OBS) === 0) {
        var resto = obs.substring(MARCA_OBS.length)
        var sep = resto.indexOf(' | ')
        rec.set('observacoes', sep >= 0 ? resto.substring(sep + 3) : '')
      }
      app.save(rec)
    }

    // remove os campos criados
    var col = app.findCollectionByNameOrId('factories')
    var statusField = col.fields.getByName('potencial_status')
    if (statusField) col.fields.removeById(statusField.id)
    var dataField = col.fields.getByName('potencial_validado_em')
    if (dataField) col.fields.removeById(dataField.id)
    app.save(col)
  },
)
