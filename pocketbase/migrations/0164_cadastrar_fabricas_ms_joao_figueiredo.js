/// <reference path="../pb_data/types.d.ts" />

/**
 * Migracao 0164: cadastra as 13 fabricas de nutricao animal do Mato Grosso do Sul
 * levantadas por Joao Figueiredo e vincula a carteira dele
 * (gestao_tecnica 4urt19q2phjs7fn / salesOwner xhl48ye8ayb8fbu).
 *
 * Fonte dos dados: planilha "Fabricas_Nutricao_Animal_MS_Blink_2_.xlsx" (30/11/2026),
 * com razao social, endereco e CEP conferidos na Receita Federal (BrasilAPI, 30/11/2026).
 *
 * Tres CNPJs vieram "nao confirmado" na planilha e foram levantados nesta migracao:
 * Tecnoblock (11.544.478/0001-07), Rumiphos (37.539.061/0001-31, hoje Allnova) e
 * Liquida (05.634.999/0001-44). As ressalvas estao em observacoes.
 *
 * Regras:
 * - Idempotente: nao cria se ja existir conta viva com o mesmo CNPJ.
 * - tipo = Cliente, funnelStage = Lead, status = Prospeccao, potencial a_levantar.
 * - Auditoria em entity_change_logs.
 */

migrate(
  (app) => {
    var VENDEDOR_ID = '4urt19q2phjs7fn' // Joao Figueiredo (gestao_tecnica)
    var SALES_OWNER = 'xhl48ye8ayb8fbu' // Joao Pedro / Joao Figueiredo (users)
    var LOTE = '0164 - fabricas MS (30/11/2026)'

    // [nome, cnpj, razao, cidade, uf, region, cep, logradouro, numero, bairro,
    //  endereco, telefone, perfil, especie, prioridade, fit, carteira, obs, proximos_passos]
    // [nome, cnpj, razao, cidade, uf, region, cep, logradouro, numero, bairro,
    //  endereco, telefone, perfil, especie, prioridade, fit, carteira, obs, proximos_passos]
    var DADOS = []
    DADOS.push([
      'Macal',
      '15565260000181',
      'DOMINO INDUSTRIA E COMERCIO LTDA',
      'Campo Grande',
      'MS',
      ['Centro-Oeste'],
      '79092612',
      'DR. GUNTER HANS',
      '1400',
      'SAO PEDRO',
      'Av. Dr. Gunter Hans, 1400, São Pedro',
      '6733862020',
      ['Indústria'],
      ['Ruminantes'],
      ['High'],
      9,
      'RUMINANTES',
      'Razão social: DOMINO INDUSTRIA E COMERCIO LTDA | MAPA: Consultar lista MAPA atualizada em 05/08/2026 | Licença: Não localizada — verificar SEMADUR | Evidência: Fábrica própria no mesmo endereço da matriz, primeira empresa de nutrição animal do Centro-Oeste com ISO 22000, adquirida pela Fevara em dez/2025 | Produtos: Sal mineral, proteinado, núcleos e rações para bovinos de corte e leite, ovinos e equinos | Abordagem: Abordar gerência técnica e suprimentos. Controlador novo (Fevara) revisa portfólio e fornecedores de ingredientes: janela de homologação aberta para prebiótico e mineral orgânico no núcleo.',
      'Abordar gerência técnica e suprimentos. Controlador novo (Fevara) revisa portfólio e fornecedores de ingredientes: janela de homologação aberta para prebiótico e mineral orgânico no núcleo.',
    ])
    DADOS.push([
      'Zoomix',
      '00790872000109',
      'ZOOMIX - SUPLEMENTACAO ANIMAL LTDA',
      'Campo Grande',
      'MS',
      ['Centro-Oeste'],
      '79076000',
      'MARECHAL DEODORO',
      '7505',
      'ZONA RURAL',
      'MARECHAL DEODORO 7505',
      '6730448200',
      ['Indústria'],
      ['Ruminantes'],
      ['High'],
      9,
      'RUMINANTES',
      'Razão social: ZOOMIX - SUPLEMENTACAO ANIMAL LTDA | MAPA: Consultar lista MAPA atualizada em 05/08/2026 | Licença: Não localizada — verificar SEMADUR | Evidência: Matriz e fábrica no mesmo município, 51 a 200 funcionários, cinco linhas em comercialização ativa | Produtos: Linhas Básica, Total, Nitro, Zap e Núcleo, para bovinos, ovinos e equinos | Abordagem: Formulador independente com decisão de fórmula local. Entrar por desempenho em dieta de alto grão: adsorvente de micotoxinas e levedura viva.',
      'Formulador independente com decisão de fórmula local. Entrar por desempenho em dieta de alto grão: adsorvente de micotoxinas e levedura viva.',
    ])
    DADOS.push([
      'Tecnoblock',
      '11544478000107',
      'SGA Sociedade Geral Agropecuária Ltda',
      'Campo Grande',
      'MS',
      ['Centro-Oeste'],
      '79097842',
      'BR-060',
      'S/N',
      'JARDIM TARUMA',
      'Região da BR-060, saída para Cuiabá',
      '6730152750',
      ['Indústria'],
      ['Ruminantes'],
      ['High'],
      8,
      'RUMINANTES',
      'CNPJ 11.544.478/0001-07 levantado em 30/11/2026 (a planilha trazia não confirmado). Razão social na Receita é SGA Sociedade Geral Agropecuária Ltda, nome fantasia Tecnoblock. | MAPA não localizado | Licença não localizada | Evidência: sede e fábrica em Campo Grande, fundada em 2012 com capital italiano, 15 produtos, expansão para o Rio Grande do Sul | Produtos: blocos multiminerais sólidos para bovinos de corte e leite, equinos e ovinos | Abordagem: bloco exige alta inclusão mineral e ligante, conversa direta para mineral orgânico e prebiótico.',
      'Bloco exige alta inclusão mineral e ligante: conversa direta para mineral orgânico e prebiótico. Contato (67) 3015-2750.',
    ])
    DADOS.push([
      'Bello Alimentos / Frango Bello',
      '08201770000104',
      'BELLO ALIMENTOS LTDA',
      'Itaquiraí',
      'MS',
      ['Centro-Oeste'],
      '79968899',
      'RURAL RODOVIA BR 163, KM 74',
      'S/N',
      'AREA RURAL DE ITAQUIRAI',
      'BR-163, km 74, área rural',
      '',
      ['Integradora'],
      ['Aves'],
      ['High'],
      8,
      'AVES',
      'Fábrica de ração cativa: o CNPJ da matriz tem CNAE de abate de aves, o 1066-0/00 aparece na filial 08.201.770/0002-95. Compra de aditivos pode ser decidida pela controladoria do Grupo Pluma (PR), confirmar autonomia local antes de negociar. | MAPA não localizado | Evidência: sede administrativa em Itaquiraí, abate de 290.500 aves/dia, 85 mil kg de embutidos e 90 mil peixes/dia, 452 aviários, 86 produtores integrados, 29 filiais e 5.662 colaboradores, SIF 3409, exporta para mais de 50 países | Produtos: ração e núcleo para consumo dos aviários integrados, com fabricação própria',
      'Volume de ração dimensionado por 290,5 mil aves abatidas/dia (ordem de 1.000 t de ração/dia): maior demanda potencial de adsorvente de micotoxinas em milho e prebiótico do estado, com forte apelo em retirada de antimicrobiano. Entrar pelo técnico de nutrição avícola e confirmar autonomia local antes de negociar preço.',
    ])
    DADOS.push([
      'Dalmacia',
      '13969809000178',
      'DALMACIA ALIMENTOS LTDA',
      'Ladário',
      'MS',
      ['Centro-Oeste'],
      '79370000',
      'BR 262 KM 772',
      'SN',
      'ZONA RURAL',
      'BR 262 KM 772 SN',
      '6732329463',
      ['Indústria'],
      ['Ruminantes'],
      ['Medium'],
      7,
      'RUMINANTES',
      'Mesma empresa da ex-Pantagro (filial 13.969.809/0002-59): uma conta, não duas. | MAPA MS-07263, ativo, FAB AD CO IN RA SU | Licença: registro empresarial ativo no CREA-MS, cancelamento de registro de filial em análise em 2026 | Evidência: agroindústria com parque industrial próprio, operação anterior sob a marca Pantagro, entrega em raio de 70 km sem custo adicional | Produtos: rações, suplementos minerais e proteinados para bovinos de corte e leite',
      'Argumento de custo por tonelada e redução de perda logística. Atenção: não visitar duas vezes o mesmo grupo Pantagro/Dalmacia/Elite Rural.',
    ])
    DADOS.push([
      'CSFA',
      '12614560000115',
      'CSFA INDUSTRIA E COMERCIO DE RACOES ANIMAL LTDA',
      'Chapadão do Sul',
      'MS',
      ['Centro-Oeste'],
      '79560000',
      'RODOVIA MS 306',
      'KM 107',
      'ZONA RURAL',
      'Rodovia MS-306, km 107',
      '6735621818',
      ['Indústria'],
      ['Ruminantes'],
      ['Medium'],
      7,
      'RUMINANTES',
      'Melhor prova documental de produção real do estado: Licença de Operação 17/2021 do IMASUL (processo 61/401216/2017) para fabricação de rações acima de 1.000 m2 e produção de óleos e gorduras. Acordo coletivo 2025/2027 vigente. | Produtos: rações e suplementos, com integração a óleos e gorduras de origem vegetal e animal',
      'Dono acessível (sócio Severino Bispo da Silva Junior). Região de confinamento: adsorvente de micotoxinas em dieta de alto grão.',
    ])
    DADOS.push([
      'Coopersa',
      '70363650000187',
      'COOPERATIVA AGROINDUSTRIAL AMAMBAI - COOPERSA',
      'Amambai',
      'MS',
      ['Centro-Oeste'],
      '79993899',
      'RODOVIA MUNICIPAL AMAMBAI SERTAOZINHO',
      'KM 01',
      'ZONA RURAL',
      'Rodovia Municipal Amambai/Sertãozinho, km 01, Zona Rural',
      '6734812287',
      ['Indústria'],
      ['Ruminantes'],
      ['Medium'],
      7,
      'RUMINANTES',
      'MAPA: sal mineralizado e suplemento mineral para rações. 2a colocada do MS na avaliação de conformidade do MAPA, fundada em 1993. | Licença não localizada, verificar órgão ambiental municipal de Amambai | Produtos: rações para bovinos, suínos, ovinos, equinos e frangos, e sal mineral, com venda comercial',
      'Forte aderência a prebiótico e mineral orgânico em ração de suíno. Decisão colegiada: mapear diretoria técnica antes da visita.',
    ])
    DADOS.push([
      'Fujii',
      '15417629000109',
      'AGROPECUARIA FUJII LTDA',
      'Dourados',
      'MS',
      ['Centro-Oeste'],
      '79803020',
      'RUA ALBINO TORRACA',
      '725',
      'JARDIM AMERICA',
      'R. 31 de Março, 80 e BR-163 km 02',
      '6734243033',
      ['Indústria'],
      ['Ruminantes'],
      ['Medium'],
      7,
      'RUMINANTES',
      'ATENÇÃO: o CNPJ 15.417.629/0001-09 é da Agropecuária Fujii, com CNAE imobiliário, não é a fábrica. A fábrica registrada no MAPA é a antiga Fujii Alimentos, hoje Nutrimentos Fujii (CNPJ 36.816.080/0001-03), BAIXADA desde 28/01/2025 por encerramento de liquidação judicial. Confirmar se a planta segue operando e sob qual CNPJ antes de visitar. | Produtos: sal mineral, núcleos e rações para bovinos de corte e leite, ovinos e equinos',
      'Ligar antes de visitar: confirmar operação e CNPJ atual da planta de Dourados.',
    ])
    DADOS.push([
      'Rumiphos',
      '37539061000131',
      'ALLNOVA COMERCIO DE SAL MINERAL E RACOES LTDA',
      'Paranaíba',
      'MS',
      ['Centro-Oeste'],
      '79500000',
      'AVENIDA ENGENHEIRO MARCELO MIRANDA SOARES',
      '1115',
      'SANTO ANTONIO',
      'Av. Eng. Marcelo Miranda Soares, 1115, Vila Santo Antônio',
      '',
      ['Indústria'],
      ['Ruminantes'],
      ['Medium'],
      7,
      'RUMINANTES',
      'CNPJ 37.539.061/0001-31 levantado em 30/11/2026 (a planilha trazia não confirmado). Hoje a razão social é Allnova Comércio de Sal Mineral e Rações, CNAE principal é atacado (4623-1/09), e o registro MAPA MS-07259 é do nome antigo Rumiphos. Fábrica a confirmar no endereço. | Grupo H.J. Baker | Produtos: sal mineral e suplementos proteicos para ruminantes',
      'Confirmar matriz e autonomia de compra: controlada pelo grupo H.J. Baker, a decisão pode estar fora do MS.',
    ])
    DADOS.push([
      'Liquida',
      '05634999000144',
      'LIQUIDA SUPLEMENTOS MINERAIS LTDA',
      'Campo Grande',
      'MS',
      ['Centro-Oeste'],
      '79018815',
      'RUA DR NICOLA CASAL CAMINHA',
      '313',
      'P. EMPRESARIAL NORTE',
      'R. Dr. Nicola Casal Caminha, 313, Polo Empresarial Norte',
      '673267264',
      ['Indústria'],
      ['Ruminantes'],
      ['Medium'],
      6,
      'RUMINANTES',
      'CNPJ 05.634.999/0001-44 levantado em 30/11/2026 (a planilha trazia não confirmado). CNAE 1066-0/00 fabricação de alimentos para animais, ativa desde 2003, MAPA MS-55023 ativo. | Evidência: instalada no Polo Empresarial Norte com incentivo PRODES em 2003, tecnologia de suplemento mineral líquido | Produtos: suplementação mineral líquida para bovinos',
      'Suplemento líquido é nicho: entrar por estabilidade da formulação e custo por cabeça.',
    ])
    DADOS.push([
      'Agrotaju',
      '01131224000103',
      'AGROTAJU PRODUTOS AGROPECUARIOS LTDA',
      'Campo Grande',
      'MS',
      ['Centro-Oeste'],
      '79010110',
      'RUA ENOCH VIEIRA DE ALMEIDA',
      '292',
      'N.SRA.DE FATIMA',
      'Av. Armando Silvestrini, 153, Quadra 08, Lote 9A2, Polo Empresarial Oeste',
      '6733510074',
      ['Indústria'],
      ['Ruminantes'],
      ['Medium'],
      6,
      'RUMINANTES',
      'Atenção: o CNAE principal na Receita é comércio varejista (4789-0/04); fabricação de alimentos para animais aparece como atividade secundária. Tem registro MAPA MS-07057 ativo, FAB CO RA. Licença de Operação em renovação na PLANURB. | Evidência: unidade incentivada pelo PRODES com doação de lote municipal, filial 0004-48 no mesmo município | Produtos: moagem, produtos amiláceos e alimentos para animais',
      'Validar com o MAPA antes da visita. Entrar por custo por tonelada.',
    ])
    DADOS.push([
      'Agro-Sal',
      '24628208000118',
      'AGRO-SAL NUTRICAO ANIMAL LTDA',
      'Costa Rica',
      'MS',
      ['Centro-Oeste'],
      '79550000',
      'RUA ARGENTINA',
      '857',
      'JARDIM ELDORADO',
      'Rua Argentina, 857, Jardim Eldorado',
      '6732473184',
      ['Indústria'],
      ['Ruminantes'],
      ['Medium'],
      5,
      'RUMINANTES',
      'MAPA não localizado. Cadastrada como indústria no inventário municipal de Costa Rica, com plano de gerenciamento de resíduos vinculado ao licenciamento (fonte SEMTMA). Ativa desde 1988, microempresa. | Produtos: suplementos minerais e nutrição animal',
      'Porte pequeno: entrar por custo por tonelada e retorno comprovado, não por portfólio amplo.',
    ])
    DADOS.push([
      'Elite Rural',
      '02991136000136',
      'ELITE RURAL PRODUTOS AGROINDUSTRIAIS LTDA',
      'Corumbá',
      'MS',
      ['Centro-Oeste'],
      '79333090',
      'RUA CUIABA',
      '2265',
      'DOM BOSCO',
      'Rua Cuiabá, 2265, Lote 159, Sala 03, Dom Bosco',
      '6799945840',
      ['Distribuidores'],
      ['Multiespécies'],
      ['Low'],
      5,
      'RUMINANTES',
      'Canal: o domínio de e-mail é pantagro.com.br, indicando vínculo com o grupo Pantagro/Dalmacia (Ladário). Alinhar com a Dalmacia antes de abordar, para não visitar o mesmo grupo duas vezes. Planta industrial ainda não confirmada: o endereço é sala comercial e o CNAE 1066-0/00 é secundário, principal é atacado (4623-1/08). Foi reincluída na lista por decisão comercial, com validação pendente. | Produtos: insumos, rações e suplementos, com fracionamento e distribuição',
      'Confirmar existência de planta fabril antes de qualquer visita. Provável canal, não indústria.',
    ])

    var col = app.findCollectionByNameOrId('factories')

    var logCol = null
    try {
      logCol = app.findCollectionByNameOrId('entity_change_logs')
    } catch (e) {
      console.log('[0164] entity_change_logs indisponivel: ' + e)
    }

    var criados = 0
    var pulados = 0
    var criadosIds = []

    for (var i = 0; i < DADOS.length; i++) {
      var d = DADOS[i]
      var nome = d[0]
      var cnpj = d[1]

      if (cnpj) {
        var existentes = app.findRecordsByFilter(
          'factories',
          'cnpj = {:cnpj} && is_deleted != true',
          '',
          1,
          0,
          { cnpj: cnpj },
        )
        if (existentes && existentes.length > 0) {
          pulados++
          console.log('[0164] ja existe, pulando: ' + nome + ' (' + cnpj + ')')
          continue
        }
      }

      var rec = new Record(col)
      rec.set('name', nome)
      if (cnpj) rec.set('cnpj', cnpj)
      rec.set('city', d[3])
      rec.set('state', d[4])
      rec.set('region', d[5])
      rec.set('country', 'Brasil')
      rec.set('cep', d[6])
      rec.set('logradouro', d[7])
      rec.set('numero', d[8])
      rec.set('bairro', d[9])
      rec.set('address', d[10])
      rec.set(
        'standardized_address',
        d[10] + ', ' + d[3] + ' - ' + d[4] + (d[6] ? ', CEP: ' + d[6] : ''),
      )
      if (d[11]) {
        rec.set('telefone', d[11])
        rec.set('contactPhone', d[11])
      }
      rec.set('profile_type', [d[12]])
      rec.set('animalSpecies', [d[13]])
      rec.set('grupo_cliente', 'Indústrias')
      rec.set('notes', 'Razao social: ' + d[2])
      rec.set('observacoes', d[17])
      if (d[18]) rec.set('proximos_passos', d[18])

      rec.set('tipo', 'Cliente')
      rec.set('funnelStage', 'Lead')
      rec.set('carteira', d[16])
      rec.set('status', ['Prospeção'])
      rec.set('priority', [d[14]])
      rec.set('winProbability', 10)
      rec.set('focusLevel', String(d[15]))
      rec.set('operationTypes', 'Ração')
      rec.set('salesChannel', 'Direct')
      rec.set('potentialValue', 0)
      rec.set('potencial_status', 'a_levantar')
      rec.set('address_status', d[7] ? 'complete' : 'partial')
      rec.set('precisao', d[8] ? 'rua' : 'cidade')
      rec.set('geocode_precision', d[8] ? 'street' : 'city')
      rec.set('ultima_edicao_origem', 'excel')
      rec.set('vendedor_id', VENDEDOR_ID)
      rec.set('salesOwner', SALES_OWNER)
      rec.set('lastInteraction', new Date().toISOString())

      app.runInTransaction((txApp) => {
        txApp.save(rec)

        if (logCol) {
          var log = new Record(logCol)
          log.set('entity_type', 'factories')
          log.set('entity_id', rec.id)
          log.set('entity_name', nome)
          log.set('user_name', 'Sistema (Migracao 0164)')
          log.set('field', 'name')
          log.set('old_value', '')
          log.set('new_value', nome)
          log.set('action', 'create')
          log.set(
            'change_summary',
            'Cliente criado pelo lote ' + LOTE + ' e atribuido ao vendedor Joao Figueiredo.',
          )
          txApp.save(log)
        }
      })

      criadosIds.push(rec.id)
      criados++
    }

    console.log(
      '[0164] lote=' + LOTE + ' criados=' + criados + ' pulados_por_cnpj_existente=' + pulados,
    )
    console.log('[0164] ids=' + JSON.stringify(criadosIds))
  },
  (app) => {
    // Rollback: remove as contas deste lote pelo nome + vendedor + origem,
    // que e o rastro que sobra depois de aplicada.
    var NOMES = [
      'Macal',
      'Zoomix',
      'Tecnoblock',
      'Bello Alimentos / Frango Bello',
      'Dalmacia',
      'CSFA',
      'Coopersa',
      'Fujii',
      'Rumiphos',
      'Liquida',
      'Agrotaju',
      'Agro-Sal',
      'Elite Rural',
    ]
    var removidos = 0
    for (var i = 0; i < NOMES.length; i++) {
      var achados = app.findRecordsByFilter(
        'factories',
        'name = {:nome} && vendedor_id = {:v} && ultima_edicao_origem = {:o}',
        '',
        5,
        0,
        { nome: NOMES[i], v: '4urt19q2phjs7fn', o: 'excel' },
      )
      for (var j = 0; j < achados.length; j++) {
        try {
          app.delete(achados[j])
          removidos++
        } catch (e) {}
      }
    }
    console.log('[0164] rollback removeu ' + removidos + ' contas')
  },
)
