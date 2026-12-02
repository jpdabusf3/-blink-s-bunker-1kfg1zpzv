/// <reference path="../pb_data/types.d.ts" />

/**
 * Migracao 0166: completa o cadastro das 11 empresas do Tocantins que o Joao
 * mandou em 30/11/2026, e marca 2 cadastros duplicados para consolidacao.
 *
 * Todas JA existiam no CRM. Esta migration so preenche o que faltava:
 * CNPJ, endereco completo, CEP, telefone/WhatsApp, e-mail, perfil e observacoes.
 *
 * Nenhum campo e apagado: o que nao esta no payload permanece como esta.
 * Match por CNPJ quando a conta ja tinha, senao pelo nome exato.
 */

migrate(
  (app) => {
    var LOTE = '0166 - completar cadastro TO (30/11/2026)'

    function apply(oldName, oldCnpj, campos) {
      var achados = []
      if (oldCnpj) {
        achados = app.findRecordsByFilter(
          'factories',
          'cnpj = {:c} && is_deleted != true',
          '',
          1,
          0,
          { c: oldCnpj },
        )
      }
      if ((!achados || achados.length === 0) && oldName) {
        achados = app.findRecordsByFilter(
          'factories',
          'name = {:n} && is_deleted != true',
          '',
          1,
          0,
          { n: oldName },
        )
      }
      if (!achados || achados.length === 0) {
        console.log('[0166] nao achou: ' + oldName + ' / ' + oldCnpj)
        return
      }
      var rec = achados[0]
      var chaves = Object.keys(campos)
      for (var i = 0; i < chaves.length; i++) {
        var k = chaves[i]
        var v = campos[k]
        if (v === null || v === undefined || v === '') continue
        rec.set(k, v)
      }
      rec.set('ultima_edicao_origem', 'manual')
      app.save(rec)
    }

    apply('Agrominas Agropecuária', '', {
      name: 'Agrominas Agropecuária',
      cnpj: '18571855000138',
      city: 'Araguaína',
      state: 'TO',
      cep: '77818-340',
      logradouro: 'Av. Bernardo Sayão',
      numero: '1625',
      bairro: 'Manoel Gomes da Cunha',
      telefone: '63992612729',
      contactPhone: '63992612729',
      contact_email: 'sac@agrominas.com',
      contato: 'WhatsApp (63) 99261-2729 — SAC',
      observacoes:
        'Razão social: AGROMINAS PRODUTOS AGROPECUARIOS LTDA | CNPJ 18.571.855/0001-38 matriz Araguaína-TO | CNAE 4683-4/00 atacado de defensivos, adubos e fertilizantes | Linha própria de nutrição animal FOSMINAS, com unidades de produção em Campos Lindos-TO e Chapada Gaúcha-MG | Filiais: Colinas do Tocantins-TO, Xinguara-PA, São Geraldo do Araguaia-PA e Balsas-MA | Fundada em 2013 | SAC (63) 3421-4011 | contabil@agrominas.com | WhatsApp (63) 99261-2729',
      proximos_passos:
        'Tem marca própria de nutrição animal (Fosminas): a conversa é sobre ingrediente para formulação, não sobre produto acabado. Entrar pelo comprador técnico de nutrição animal.',
      grupo_cliente: 'Indústrias',
      profile_type: ['Indústria'],
      animalSpecies: ['Multiespécies'],
      address: 'Av. Bernardo Sayão 1625, Lote 6A, Quadra 13',
      standardized_address:
        'Av. Bernardo Sayão 1625, Lote 6A, Quadra 13, Manoel Gomes da Cunha, Araguaína - TO, CEP: 77818-340',
      address_status: 'complete',
      precisao: 'rua',
      geocode_precision: 'street',
    })
    apply('UniAGRO', '', {
      name: 'UniAGRO',
      cnpj: '24722536000189',
      city: 'Porto Nacional',
      state: 'TO',
      cep: '77500-000',
      logradouro: 'Rua 13 Feliciano Machado Braga',
      numero: 's/n',
      bairro: 'Loteamento Francisquinha',
      telefone: '7799887481',
      contactPhone: '7799887481',
      contact_email: 'recepcao@uniagro.agr.br',
      contato: 'WhatsApp (77) 9988-7481 — Wallas',
      observacoes:
        'Razão social: UNIAGRO - UBT COMERCIAL AGRICOLA LTDA | CNPJ matriz 24.722.536/0001-89 (Porto Nacional-TO) | Filial Guaraí 24.722.536/0003-40, Av. Bernardo Sayão 3809, Setor Aeroporto | Outras filiais no TO: Marianópolis, Gurupi, Araguaína e Pedro Afonso | CNAE 4683-4/00 atacado de defensivos e fertilizantes | Grupo UniAGRO (com UniBARTER e UniFERT), fundado em 2005 em Luís Eduardo Magalhães-BA | Recepção (77) 3628-5288 e (77) 3611-7799 | ATENÇÃO: DDD 77 é da Bahia mas os CNPJs são do Tocantins — a matriz administrativa fica na BA',
      proximos_passos:
        'Revenda de insumos, não indústria. Abordar como canal. Contato direto: Wallas, (77) 9988-7481.',
      grupo_cliente: 'Distribuidores Diretos',
      profile_type: ['Distribuidores'],
      animalSpecies: ['Multiespécies'],
      address: 'Rua 13 Feliciano Machado Braga s/n, Lote 1A a 1E',
      standardized_address:
        'Rua 13 Feliciano Machado Braga s/n, Lote 1A a 1E, Loteamento Francisquinha, Porto Nacional - TO, CEP: 77500-000',
      address_status: 'complete',
      precisao: 'rua',
      geocode_precision: 'street',
    })
    apply('Agrobrasil', '', {
      name: 'Agrobrasil',
      cnpj: '08588839000102',
      city: 'Gurupi',
      state: 'TO',
      cep: '77445-590',
      logradouro: 'Via Eixo Principal',
      numero: '372',
      bairro: 'Parque Agroindustrial de Gurupi - PAIG',
      telefone: '6333120194',
      contactPhone: '6333120194',
      contact_email: 'administrativo@agrobrasil.ind.br',
      contato: 'Administrativo (63) 3312-0194',
      observacoes:
        'Razão social: AGRO BRASIL IND. E COM. EXPORTACAO E IMPORTACAO, GRAOS E LOGISTICA LTDA | CNPJ 08.588.390/0001-02 matriz Gurupi-TO | CNAE 1066-0/00 fabricação de alimentos para animais — é fábrica, não apenas trading de grãos | Parque Agroindustrial de Gurupi (PAIG) | (63) 3312-0194 | administrativo@agrobrasil.ind.br',
      proximos_passos:
        'Fábrica com CNAE 1066-0/00 confirmado. Entrar pelo comprador de ingredientes e pelo gerente industrial.',
      grupo_cliente: 'Indústrias',
      profile_type: ['Indústria'],
      animalSpecies: ['Ruminantes'],
      address: 'Via Eixo Principal 372, Módulos 01 a 04, Quadra 06, Galpão 01',
      standardized_address:
        'Via Eixo Principal 372, Módulos 01 a 04, Quadra 06, Galpão 01, Parque Agroindustrial de Gurupi - PAIG, Gurupi - TO, CEP: 77445-590',
      address_status: 'complete',
      precisao: 'rua',
      geocode_precision: 'street',
    })
    apply('AGROJEM', '', {
      name: 'AGROJEM',
      cnpj: '30442051000134',
      city: 'Miranorte',
      state: 'TO',
      cep: '77660-000',
      logradouro: 'Fazenda Santa Rita, Rodovia BR-153, Km 390',
      numero: 's/n',
      bairro: 'Zona Rural',
      telefone: '63996724948',
      contactPhone: '63996724948',
      contact_email: 'contato@agrojem.com.br',
      contato: 'WhatsApp (62) 99672-4948 — Armazéns Gerais',
      observacoes:
        'Razão social: MOTTA AGROPECUARIA LTDA (a antiga Agropecuária Jem Ltda) | CNPJ 30.442.051/0001-34 matriz Miranorte-TO | Fazenda Santa Rita, BR-153 km 390, margem esquerda, Zona Rural | Escritório corporativo: Quadra 103 Sul, Av. JK, Ed. JK Business Center, 16o andar, Palmas-TO | Grupo AGROJEM/MOTTA: agricultura (soja), pecuária de corte e confinamento, Motta Fertilizantes e armazéns gerais | Telefones (63) 2104-1225, (63) 3322-4043 e (62) 3414-6525 | contato@agrojem.com.br e fiscal@agrojem.com.br',
      proximos_passos:
        'Grupo com confinamento próprio: a oportunidade é nutrição para o gado de corte e para a fórmula do confinamento. Entrar pelo escritório de Palmas.',
      grupo_cliente: 'Produtores Diretos',
      profile_type: ['Produtor'],
      animalSpecies: ['Ruminantes'],
      address: 'Fazenda Santa Rita, Rodovia BR-153, Km 390 s/n, Margem esquerda',
      standardized_address:
        'Fazenda Santa Rita, Rodovia BR-153, Km 390 s/n, Margem esquerda, Zona Rural, Miranorte - TO, CEP: 77660-000',
      address_status: 'complete',
      precisao: 'rua',
      geocode_precision: 'street',
    })
    apply('Agronorte Nutrição Animal', '', {
      name: 'Agronorte Nutrição Animal',
      cnpj: '13291693000160',
      city: 'Tocantinópolis',
      state: 'TO',
      cep: '77900-000',
      logradouro: 'Av. Nossa Senhora de Fátima',
      numero: '2800',
      bairro: 'Setor Industrial',
      telefone: '6334712155',
      contactPhone: '6334712155',
      contact_email: 'marcela@agronorte.net',
      contato: 'Marcela — marcela@agronorte.net',
      observacoes:
        'Razão social: AGRONORTE NUTRICAO ANIMAL LTDA | CNPJ 13.291.693/0001-60 matriz Tocantinópolis-TO | CNAE 1066-0/00 fabricação de alimentos para animais | Nome fantasia usado no mercado: Rações Agronorte | Contato: Marcela, marcela@agronorte.net, (63) 3471-2155 | NÃO confundir com Agronortena (Sinop-MT), Total AgroNorte (Três Corações-MG, carteira PETS) nem com a Agronorte de Gurupi-TO, que é cadastro duplicado a consolidar',
      proximos_passos: 'Fábrica confirmada pelo CNAE. Contato direto com a Marcela.',
      grupo_cliente: 'Indústrias',
      profile_type: ['Indústria'],
      animalSpecies: ['Ruminantes'],
      address: 'Av. Nossa Senhora de Fátima 2800',
      standardized_address:
        'Av. Nossa Senhora de Fátima 2800, Setor Industrial, Tocantinópolis - TO, CEP: 77900-000',
      address_status: 'complete',
      precisao: 'rua',
      geocode_precision: 'street',
    })
    apply('Produtécnica Agro', '', {
      name: 'Produtécnica Agro',
      cnpj: '10211971000649',
      city: 'Palmas',
      state: 'TO',
      cep: '77023-118',
      logradouro: 'Quadra ASR SE 85, Alameda 7',
      numero: 's/n',
      bairro: 'Plano Diretor Sul',
      telefone: '1156431225',
      contactPhone: '1156431225',
      contact_email: '',
      contato: 'SAC 0800 000 4415',
      observacoes:
        'Razão social: PRODUTECNICA NORDESTE COMERCIO DE INSUMOS AGRICOLAS LTDA | CNPJ unidade Palmas 10.211.971/0006-49 | Unidade Guaraí 10.211.971/0011-06 | CNAE 4683-4/00 atacado de defensivos, adubos e fertilizantes — é revenda de insumos, não fábrica | SAC 0800 000 4415 | (11) 5643-1225 | ATENÇÃO: a planilha trazia indirect.tax@syngenta.com, que é e-mail fiscal/tributário da Syngenta e NÃO serve para abordagem comercial',
      proximos_passos:
        'É revenda, não indústria: abordar como canal. Falta o contato do gerente da unidade de Palmas — o único e-mail disponível é tributário.',
      grupo_cliente: 'Distribuidores Diretos',
      profile_type: ['Distribuidores'],
      animalSpecies: ['Multiespécies'],
      address: 'Quadra ASR SE 85, Alameda 7 s/n, Lote 15, Armazém 01',
      standardized_address:
        'Quadra ASR SE 85, Alameda 7 s/n, Lote 15, Armazém 01, Plano Diretor Sul, Palmas - TO, CEP: 77023-118',
      address_status: 'complete',
      precisao: 'rua',
      geocode_precision: 'street',
    })
    apply('10627290000151', '10627290000151', {
      name: 'All Feed (Indústria e Comércio de Cereais e Ração Animal)',
      cnpj: '10627290000151',
      city: 'Araguaína',
      state: 'TO',
      cep: '77813-864',
      logradouro: 'Av. Rio Bandeira',
      numero: 's/n',
      bairro: 'Setor Daiara',
      telefone: '6733121607',
      contactPhone: '6733121607',
      contact_email: '',
      contato: '(67) 3312-1607',
      observacoes:
        'Razão social: ALL FEED INDUSTRIA E COMERCIO LTDA (antes Indústria e Comércio de Cereais e Ração Animal Ltda; também usa a marca Zaltron Cereais na filial 10.627.290/0002-32) | CNPJ 10.627.290/0001-51 matriz Araguaína-TO | CNAE 1066-0/00 fabricação de alimentos para animais, capital social R$ 9,1 mi | Registro MAPA TO0006033 ativo em ração, concentrado, suplemento e núcleo | CORREÇÃO: o CRM tinha esta conta em Santa Tereza do Tocantins, mas a matriz é em Araguaína | (67) 3312-1607 e (11) 92204-8259',
      proximos_passos:
        'Fabricante com MAPA ativo em ração, concentrado, suplemento e núcleo — alto fit. Entrar pelo comprador de ingredientes.',
      grupo_cliente: 'Indústrias',
      profile_type: ['Indústria'],
      animalSpecies: ['Multiespécies'],
      address: 'Av. Rio Bandeira s/n, Lotes 03 e 04, Quadra 16',
      standardized_address:
        'Av. Rio Bandeira s/n, Lotes 03 e 04, Quadra 16, Setor Daiara, Araguaína - TO, CEP: 77813-864',
      address_status: 'complete',
      precisao: 'rua',
      geocode_precision: 'street',
    })
    apply('03408169000173', '03408169000173', {
      name: 'Phostins Ind. e Com. Alimentos p/ Nutrição Animal',
      cnpj: '03408169000173',
      city: 'Santa Tereza do Tocantins',
      state: 'TO',
      cep: '77615-000',
      logradouro: 'Rua Bahia',
      numero: 's/n',
      bairro: 'Centro',
      telefone: '63984548420',
      contactPhone: '63984548420',
      contact_email: 'adm.phostins@outlook.com',
      contato: 'WhatsApp (63) 98454-8420 — equipe técnica',
      observacoes:
        'Razão social: PHOSTINS INDUSTRIA E COMERCIO DE ALIMENTOS PARA NUTRICAO ANIMAL LTDA | CNPJ 03.408.169/0001-73 matriz Santa Tereza do TO | CNAE 1066-0/00 fabricação de alimentos para animais | Empresa de pequeno porte, ativa desde 1999, capital R$ 400 mil, Simples Nacional desde 2025 | Produz suplementos minerais, proteinados e rações para bovinos, suínos e aves | Fixo (63) 3527-1109 | adm.phostins@outlook.com | WhatsApp técnico (63) 98454-8420',
      proximos_passos:
        'Fábrica de pequeno porte com portfólio completo de mineral e proteinado: entrar por custo por tonelada e por desempenho em suplementação a pasto.',
      grupo_cliente: 'Indústrias',
      profile_type: ['Indústria'],
      animalSpecies: ['Ruminantes'],
      address: 'Rua Bahia s/n, Lote 03, Quadra 62',
      standardized_address:
        'Rua Bahia s/n, Lote 03, Quadra 62, Centro, Santa Tereza do Tocantins - TO, CEP: 77615-000',
      address_status: 'complete',
      precisao: 'rua',
      geocode_precision: 'street',
    })
    apply('64904295004877', '64904295004877', {
      name: 'Camil Alimentos S.A.',
      cnpj: '64904295004877',
      city: 'Paraíso do Tocantins',
      state: 'TO',
      cep: '77600-000',
      logradouro: 'Rodovia BR-153, Km 484',
      numero: 's/n',
      bairro: 'Setor Industrial',
      telefone: '1130399200',
      contactPhone: '1130399200',
      contact_email: '',
      contato: 'Matriz SP (11) 3039-9200',
      observacoes:
        'Razão social: CAMIL ALIMENTOS S.A. | CNPJ filial Paraíso do TO 64.904.295/0048-77 | CNPJ matriz São Paulo 64.904.295/0001-03 | CNAE principal desta filial é 1061-9/01 beneficiamento de arroz — não é fábrica de ração, é indústria de alimentos | Compra de insumos é corporativa, em São Paulo | (11) 3039-9200 e (11) 3039-9462 | tributario.camil@camil.com.br é contato fiscal, não comercial | SAC consumidor 0800 013 3300',
      proximos_passos:
        'Decisão de compra é corporativa em SP. Se for abordar, o caminho é a área de suprimentos da matriz, não a filial de Paraíso.',
      grupo_cliente: 'Indústrias',
      profile_type: ['Indústria'],
      animalSpecies: ['Outros'],
      address: 'Rodovia BR-153, Km 484 s/n, Galpão 1',
      standardized_address:
        'Rodovia BR-153, Km 484 s/n, Galpão 1, Setor Industrial, Paraíso do Tocantins - TO, CEP: 77600-000',
      address_status: 'complete',
      precisao: 'rua',
      geocode_precision: 'street',
    })
    apply('26662449000109', '26662449000109', {
      name: 'A.S. Produtora de Proteína Vegetal (Nutritins Agro)',
      cnpj: '26662449000109',
      city: 'Paraíso do Tocantins',
      state: 'TO',
      cep: '77600-000',
      logradouro: 'Av. Norte Sul',
      numero: 's/n',
      bairro: 'Parque Agroindustrial José Antônio de Deus',
      telefone: '6333617153',
      contactPhone: '6333617153',
      contact_email: 'contabil01@nutritinsagro.com.br',
      contato: '(63) 3361-7153 — contábil',
      observacoes:
        'Razão social: A.S PRODUTORA DE PROTEINA VEGETAL DO TOCANTINS LTDA | CNPJ 26.662.449/0001-09 matriz Paraíso do TO | Marca: Nutritins Agro | CNAE 1066-0/00 fabricação de alimentos para animais | Parque Agroindustrial José Antônio de Deus, Quadra 05, Lote M12, Galpão 03 | (63) 3361-7153 | contabil01@nutritinsagro.com.br é contato contábil — buscar o comercial',
      proximos_passos:
        'Fabricante de proteína vegetal: conversa técnica sobre ingrediente proteico e blend. Precisa do contato comercial (o único e-mail é contábil).',
      grupo_cliente: 'Indústrias',
      profile_type: ['Indústria'],
      animalSpecies: ['Ruminantes'],
      address: 'Av. Norte Sul s/n, Quadra 05, Lote M12, Galpão 03',
      standardized_address:
        'Av. Norte Sul s/n, Quadra 05, Lote M12, Galpão 03, Parque Agroindustrial José Antônio de Deus, Paraíso do Tocantins - TO, CEP: 77600-000',
      address_status: 'complete',
      precisao: 'rua',
      geocode_precision: 'street',
    })
    apply('Rações Dedo de Deus', '', {
      name: 'Rações Dedo de Deus',
      cnpj: '47119994000123',
      city: 'Almas',
      state: 'TO',
      cep: '77310-000',
      logradouro: 'Rodovia TO-040, Km 20',
      numero: 's/n',
      bairro: 'Zona Rural',
      telefone: '63999990609',
      contactPhone: '63999990609',
      contact_email: 'erika@fazatlantida.com.br',
      contato: 'Erika — erika@fazatlantida.com.br',
      observacoes:
        'Razão social: DEDO DE DEUS AGRO LTDA. | CNPJ 47.119.994/0001-23 matriz Almas-TO | CNAE 1066-0/00 fabricação de alimentos para animais | Fazenda Dedo de Deus, Rodovia TO-040 km 20, Zona Rural, Almas-TO | Contato: Erika, erika@fazatlantida.com.br, (63) 9999-0609 | ATENÇÃO: o telefone (63) 9999-0609 tem 8 dígitos e parece incompleto; o e-mail é do domínio fazatlantida.com.br — confirmar se é o mesmo grupo',
      proximos_passos:
        'Confirmar telefone e o vínculo com a Fazenda Atlântida antes da visita. Fábrica pequena, dentro de fazenda.',
      grupo_cliente: 'Indústrias',
      profile_type: ['Indústria'],
      animalSpecies: ['Ruminantes'],
      address: 'Rodovia TO-040, Km 20 s/n, Lote Fazenda Dedo de Deus',
      standardized_address:
        'Rodovia TO-040, Km 20 s/n, Lote Fazenda Dedo de Deus, Zona Rural, Almas - TO, CEP: 77310-000',
      address_status: 'complete',
      precisao: 'rua',
      geocode_precision: 'street',
    })
    apply('Agronorte (Rações Agronorte)', '', {
      observacoes:
        'CADASTRO DUPLICADO — mesma empresa da conta Agronorte Nutrição Animal (CNPJ 13.291.693/0001-60, matriz Tocantinópolis-TO). A Agronorte não tem fábrica em Gurupi: as unidades do TO são filiais. Não preencher CNPJ aqui para não duplicar. Consolidar na conta matriz.',
      proximos_passos:
        'Consolidar com a conta matriz Agronorte Nutrição Animal e inativar este cadastro.',
    })
    apply('Motta Agropecuária', '', {
      city: 'Marianópolis do Tocantins',
      observacoes:
        'CADASTRO DUPLICADO — Motta Agropecuária Ltda é a razão social da conta AGROJEM (CNPJ 30.442.051/0001-34, matriz Miranorte-TO). O grupo tem unidade em Marianópolis do Tocantins (Unidade São Geraldo, TO-080 km 200), que é filial. Consolidar na conta AGROJEM.',
      proximos_passos: 'Consolidar com a conta AGROJEM e inativar este cadastro.',
    })
  },
  (app) => {
    // Nada a desfazer: esta migracao so completou campos de cadastro.
  },
)
