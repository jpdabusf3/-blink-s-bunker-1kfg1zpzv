/// <reference path="../pb_data/types.d.ts" />

/**
 * Migracao 0160 - consolida as duas fichas da Nutripura em uma conta unica.
 *
 * A carteira tinha dois registros da mesma empresa, ambos em Rondonopolis-MT:
 *   - ebt78g5xq6rprmg "Nutripura Nutricao Animal Ltda" (criada 28/08/2026):
 *     cadastro completo (UF, regiao, carteira, especie, perfil, prioridade High,
 *     vendedor e gestor tecnico), mas SEM valor e marcada como Perda.
 *   - mfp22ezk0og8sfy "Nutripura" (criada 05/10/2026): registro vivo, com
 *     R$ 3.555.105, Diagnostico Tecnico, capacidade, acao realizada e uma
 *     deal_activity ("ja participamos de cotacao de zinco"), mas sem UF, regiao,
 *     carteira, especie, prioridade e sem vendedor.
 *
 * Decisao: mantem-se a ficha COM VALOR (mfp22ezk0og8sfy), porque e ela que o
 * funil e o forecast enxergam. Os campos cadastrais que so existiam na outra
 * ficha sao copiados apenas onde o registro mantido esta vazio - nada e
 * sobrescrito. A ficha antiga e desativada (soft delete) e desvinculada, para
 * nao voltar a aparecer na carteira por nenhum dos campos de vendedor.
 */

var KEEPER_ID = 'mfp22ezk0og8sfy'
var DUPLICATE_ID = 'ebt78g5xq6rprmg'

migrate(
  (app) => {
    var keeper = null
    try {
      keeper = app.findRecordById('factories', KEEPER_ID)
    } catch (e) {
      keeper = null
    }
    if (!keeper) {
      console.log('[0160] registro principal nao encontrado, nada a fazer')
      return
    }

    var dup = null
    try {
      dup = app.findRecordById('factories', DUPLICATE_ID)
    } catch (e) {
      dup = null
    }

    if (dup) {
      var fill = {
        state: 'MT',
        region: ['Centro-Oeste'],
        carteira: 'RUMINANTES',
        grupo_cliente: 'Indústrias',
        animalSpecies: ['Ruminantes'],
        profile_type: ['Indústria'],
        productLineAffinity: ['Minerais Orgânicos'],
        status: ['Prospeção'],
        priority: ['High'],
        salesChannel: 'Direct',
        tipo: 'Cliente',
        gestor_tecnico_id: 'vscx4eb1s06fuiy',
        vendedor_id: '4urt19q2phjs7fn',
      }

      var copiados = []
      for (var k in fill) {
        var atual = keeper.get(k)
        var vazio = atual === '' || atual === null || atual === undefined
        if (!vazio && Array.isArray(atual)) vazio = atual.length === 0
        if (vazio) {
          keeper.set(k, fill[k])
          copiados.push(k)
        }
      }

      // lat/lng estavam zerados embora latitude/longitude estivessem preenchidas
      if (!keeper.get('lat') && keeper.get('latitude')) keeper.set('lat', keeper.get('latitude'))
      if (!keeper.get('lng') && keeper.get('longitude')) keeper.set('lng', keeper.get('longitude'))

      var nota =
        '[0160] Consolidação das duas fichas em 27/11/2026. Razão social: Nutripura Nutricao Animal Ltda. ' +
        'Rondonópolis-MT. Ficha antiga (ebt78g5xq6rprmg) desativada; os dados cadastrais que faltavam ' +
        'aqui foram copiados dela: ' +
        copiados.join(', ') +
        '.'
      var notasAtuais = keeper.getString('notes')
      if (notasAtuais.indexOf('[0160]') === -1) {
        keeper.set('notes', notasAtuais ? notasAtuais + ' ' + nota : nota)
      }

      keeper.set('ultima_edicao_origem', 'manual')
      app.save(keeper)
      console.log('[0160] ficha principal atualizada; campos copiados: ' + copiados.join(', '))

      dup.set('is_deleted', true)
      dup.set('deleted_at', new Date().toISOString())
      dup.set('vendedor_id', '')
      dup.set('salesOwner', '')
      dup.set('gestor_tecnico_id', '')
      var notasDup = dup.getString('notes')
      var aviso = ' [0160] Ficha desativada: consolidada em ' + KEEPER_ID + ' em 27/11/2026.'
      dup.set('notes', notasDup ? notasDup + aviso : aviso)
      app.save(dup)
      console.log('[0160] ficha duplicada desativada e desvinculada')
    }
  },
  (app) => {
    // Devolve a ficha duplicada e limpa o que esta migracao copiou.
    var dup = null
    try {
      dup = app.findRecordById('factories', DUPLICATE_ID)
    } catch (e) {
      dup = null
    }
    if (dup) {
      dup.set('is_deleted', false)
      dup.set('deleted_at', '')
      dup.set('vendedor_id', '4urt19q2phjs7fn')
      dup.set('salesOwner', 'i3jvhfdwufuwfe1')
      dup.set('gestor_tecnico_id', 'vscx4eb1s06fuiy')
      app.save(dup)
    }

    var keeper = null
    try {
      keeper = app.findRecordById('factories', KEEPER_ID)
    } catch (e) {
      keeper = null
    }
    if (keeper) {
      var limpar = [
        'state',
        'region',
        'carteira',
        'grupo_cliente',
        'animalSpecies',
        'profile_type',
        'productLineAffinity',
        'status',
        'priority',
        'salesChannel',
        'tipo',
        'gestor_tecnico_id',
        'vendedor_id',
      ]
      for (var i = 0; i < limpar.length; i++) {
        var v = keeper.get(limpar[i])
        if (Array.isArray(v)) keeper.set(limpar[i], [])
        else keeper.set(limpar[i], '')
      }
      keeper.set('lat', 0)
      keeper.set('lng', 0)
      var n = keeper.getString('notes')
      var idx = n.indexOf(' [0160]')
      if (idx >= 0) keeper.set('notes', n.substring(0, idx))
      app.save(keeper)
    }
  },
)
