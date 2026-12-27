// Alimentação: alimentos, preparos da semana, refeições com modo de preparo, cardápios e lista de compras.
// Os valores de calorias e proteína são aproximados (tabelas brasileiras de composição de alimentos).

// u = unidade usada nas receitas. kcal e p (proteína, g) são por 1 unidade (1 g, 1 ml, 1 ovo...).
// compra: como o item aparece na lista de compras. f converte da receita para a compra (ex.: cozido → cru).
export const FOOD = {
  arroz: {n: 'arroz cozido', u: 'g', kcal: 1.30, p: 0.025, compra: {n: 'Arroz', cat: 'Mercearia', f: 1 / 2.7, t: 'kg'}},
  feijao: {n: 'feijão cozido (com caldo)', u: 'g', kcal: 0.76, p: 0.048, compra: {n: 'Feijão carioca', cat: 'Mercearia', f: 1 / 3, t: 'kg'}},
  lentilha: {n: 'lentilha cozida', u: 'g', kcal: 0.93, p: 0.063, compra: {n: 'Lentilha', cat: 'Mercearia', f: 1 / 2.5, t: 'kg'}},
  macarrao: {n: 'macarrão (peso cru)', u: 'g', kcal: 3.6, p: 0.12, compra: {n: 'Macarrão', cat: 'Mercearia', f: 1, t: 'kg'}},
  flocao: {n: 'flocão de milho (peso cru)', u: 'g', kcal: 3.5, p: 0.07, compra: {n: 'Flocão de milho (cuscuz)', cat: 'Mercearia', f: 1, t: 'kg'}},
  aveia: {n: 'aveia em flocos', u: 'g', kcal: 3.85, p: 0.14, compra: {n: 'Aveia em flocos', cat: 'Mercearia', f: 1, t: 'kg'}},
  molho: {n: 'molho de tomate', u: 'g', kcal: 0.35, p: 0.012, compra: {n: 'Molho de tomate', cat: 'Mercearia', f: 1, t: 'kg'}},
  pasta: {n: 'pasta de amendoim', u: 'g', kcal: 6.0, p: 0.25, compra: {n: 'Pasta de amendoim', cat: 'Mercearia', f: 1, t: 'kg'}},
  sardinha: {n: 'lata de sardinha', np: 'latas de sardinha', u: 'un', kcal: 170, p: 20, compra: {n: 'Sardinha em lata', cat: 'Mercearia', f: 1, t: 'lata'}},
  whey: {n: 'dose de whey', np: 'doses de whey', u: 'un', kcal: 120, p: 24, compra: {n: 'Whey (doses de 30 g)', cat: 'Suplementos', f: 1, t: 'dose'}},
  frango: {n: 'frango desfiado', u: 'g', kcal: 1.60, p: 0.31, compra: {n: 'Peito de frango', cat: 'Açougue', f: 1 / 0.7, t: 'kg'}},
  moida: {n: 'carne moída refogada', u: 'g', kcal: 2.2, p: 0.27, compra: {n: 'Carne moída (patinho ou acém)', cat: 'Açougue', f: 1 / 0.75, t: 'kg'}},
  ovo: {n: 'ovo', np: 'ovos', u: 'un', kcal: 70, p: 6, compra: {n: 'Ovos', cat: 'Açougue', f: 1, t: 'ovo'}},
  leite: {n: 'leite', u: 'ml', kcal: 0.6, p: 0.032, compra: {n: 'Leite', cat: 'Laticínios', f: 1, t: 'L'}},
  iogurte: {n: 'iogurte natural', u: 'g', kcal: 0.6, p: 0.035, compra: {n: 'Iogurte natural (potes de 170 g)', cat: 'Laticínios', f: 1 / 170, t: 'pote'}},
  queijo: {n: 'queijo muçarela', u: 'g', kcal: 3.0, p: 0.23, compra: {n: 'Queijo muçarela', cat: 'Laticínios', f: 1, t: 'kg'}},
  manteiga: {n: 'manteiga', u: 'g', kcal: 7.3, p: 0, compra: {n: 'Manteiga', cat: 'Laticínios', f: 1, t: 'kg'}},
  pao: {n: 'pão francês', np: 'pães franceses', u: 'un', kcal: 150, p: 4.5, compra: {n: 'Pão francês', cat: 'Padaria', f: 1, t: 'un'}},
  banana: {n: 'banana', np: 'bananas', u: 'un', kcal: 90, p: 1, compra: {n: 'Banana', cat: 'Hortifruti', f: 1, t: 'un'}},
  batatad: {n: 'batata-doce', u: 'g', kcal: 0.77, p: 0.006, compra: {n: 'Batata-doce', cat: 'Hortifruti', f: 1.1, t: 'kg'}},
  tomate: {n: 'tomate', np: 'tomates', u: 'un', kcal: 20, p: 1, compra: {n: 'Tomate', cat: 'Hortifruti', f: 1, t: 'un'}},
  legumes: {n: 'porção de legumes ou salada', np: 'porções de legumes ou salada', u: 'un', kcal: 30, p: 1.5, compra: {n: 'Legumes e folhas (cenoura, alface, repolho, abobrinha)', cat: 'Hortifruti', f: 1, t: 'porção'}},
  oleo: {n: 'óleo', u: 'ml', kcal: 8.2, p: 0}
};
export const BASICOS = ['Alho', 'Cebola', 'Sal', 'Óleo', 'Louro', 'Colorau ou páprica', 'Pimenta-do-reino', 'Café'];

// Preparos para fazer uma ou duas vezes por semana e guardar.
export const BASES = {
  arrozB: {n: 'Arroz branco soltinho', t: 25, rende: 'cerca de 1 kg cozido (5 a 6 porções)',
    ing: ['2 xícaras de arroz (uns 370 g)', '4 xícaras de água', '2 dentes de alho picados', '1 colher de sopa de óleo', '1 colher de chá de sal'],
    prep: ['Coloque a água para ferver numa chaleira ou outra panela.', 'Na panela do arroz, aqueça o óleo em fogo médio e doure o alho por 30 segundos.', 'Junte o arroz e mexa por 1 minuto.', 'Despeje a água fervendo, coloque o sal e mexa uma vez só.', 'Quando voltar a ferver, abaixe o fogo e tampe deixando uma frestinha.', 'Cozinhe por uns 15 minutos, até a água secar. Não mexa.', 'Desligue, tampe de vez e deixe descansar 5 minutos. Solte com um garfo.'],
    guarda: 'Guarde na geladeira em pote fechado, em até 2 horas depois de pronto. Dura 3 a 4 dias.'},
  feijaoB: {n: 'Feijão na panela de pressão', t: 45, rende: 'cerca de 1,5 kg cozido (10 conchas)',
    ing: ['500 g de feijão carioca', 'Água', '2 folhas de louro', '3 dentes de alho picados', '1/2 cebola picada', '1 colher de sopa de óleo', '1 colher de chá de sal'],
    prep: ['Se der, deixe o feijão de molho na água por 8 horas (ou de um dia para o outro) e jogue essa água fora. Sem molho também funciona, só demora mais.', 'Coloque o feijão na panela de pressão com o louro e cubra com água até 3 dedos acima dos grãos. Nunca passe de 2/3 da panela.', 'Feche e leve ao fogo alto. Quando começar a chiar, abaixe o fogo e conte 25 minutos (40 se não ficou de molho).', 'Desligue e espere a pressão sair sozinha. Só abra quando o pino descer.', 'Numa frigideira, doure o alho e a cebola no óleo e junte uma concha de feijão, amassando um pouco.', 'Devolva tudo para a panela, coloque o sal e ferva sem tampa por 10 minutos para engrossar.'],
    guarda: 'Dura 4 dias na geladeira. Congele em potes de 2 conchas: dura 3 meses.'},
  frangoB: {n: 'Frango desfiado na pressão', t: 30, rende: 'cerca de 700 g (5 porções de 140 g)',
    ing: ['1 kg de peito de frango sem osso', '1 cebola cortada em 4', '2 dentes de alho', '1 colher de chá de sal', '1 colher de chá de colorau ou páprica', '1 xícara de água'],
    prep: ['Coloque tudo na panela de pressão.', 'Feche e leve ao fogo alto. Quando começar a chiar, abaixe o fogo e conte 15 minutos.', 'Desligue e espere a pressão sair sozinha antes de abrir.', 'Tire o frango e desfie com dois garfos. Outro jeito: escorra quase todo o caldo, tampe a panela e chacoalhe com força por 30 segundos.', 'Misture o frango com um pouco do caldo que sobrou, para não ressecar.'],
    guarda: 'Dura 4 dias na geladeira. Congele em porções de 140 g: dura 3 meses.'},
  moidaB: {n: 'Carne moída refogada com legumes', t: 20, rende: 'cerca de 480 g (4 porções de 120 g)',
    ing: ['500 g de carne moída (patinho ou acém)', '1 cebola picada', '2 dentes de alho picados', '1 cenoura ralada', '1 tomate picado', '1 colher de chá de sal', 'Pimenta-do-reino a gosto'],
    prep: ['Aqueça uma panela larga em fogo alto, sem óleo. A carne já solta gordura.', 'Coloque a carne e deixe 2 minutos sem mexer, para dourar. Depois vá soltando com a colher.', 'Quando não tiver mais partes vermelhas, junte a cebola e o alho e refogue 2 minutos.', 'Junte a cenoura, o tomate, o sal e a pimenta.', 'Cozinhe em fogo médio por 8 minutos, mexendo de vez em quando, até secar o líquido.'],
    guarda: 'Dura 3 dias na geladeira. Congele em porções de 120 g: dura 3 meses.'},
  lentilhaB: {n: 'Lentilha cozida', t: 30, rende: 'cerca de 1 kg cozida (5 porções de 200 g)',
    ing: ['2 xícaras de lentilha (uns 400 g)', '1 cebola picada', '2 dentes de alho picados', '1 folha de louro', '1 colher de sopa de óleo', '1 colher de chá de sal', '5 xícaras de água'],
    prep: ['Lave a lentilha numa peneira. Não precisa deixar de molho.', 'Numa panela comum, doure a cebola e o alho no óleo.', 'Junte a lentilha, o louro e a água.', 'Quando ferver, abaixe o fogo e cozinhe com a tampa entreaberta por 20 a 25 minutos, até ficar macia.', 'Coloque o sal só no fim. Se secar antes de amaciar, ponha mais um pouco de água.'],
    guarda: 'Dura 4 dias na geladeira. Congela bem por 3 meses.'}
};

// Cada refeição: itens = [alimento, quantidade, ajustável?]. As quantidades ajustáveis mudam com a sua meta de calorias.
export const MEALS = {
  mingau: {n: 'Mingau de aveia com banana e whey', t: 8, itens: [['aveia', 40, 1], ['leite', 200], ['banana', 1], ['whey', 1]],
    prep: ['Numa panela pequena, misture a aveia e o leite.', 'Leve ao fogo médio, mexendo sempre, por 3 a 4 minutos, até engrossar.', 'Desligue e espere 1 minuto. Misture o whey (se colocar com o mingau fervendo, empelota).', 'Corte a banana por cima.'],
    obs: 'Com pressa: misture tudo frio num pote e deixe na geladeira de um dia para o outro.'},
  ovosPao: {n: 'Ovos mexidos com pão e banana', t: 8, itens: [['ovo', 3], ['pao', 1], ['banana', 1], ['oleo', 5]],
    prep: ['Quebre os ovos numa tigela, coloque uma pitada de sal e bata com um garfo.', 'Aqueça o óleo numa frigideira em fogo baixo.', 'Despeje os ovos e vá mexendo devagar com uma espátula, puxando das bordas para o centro.', 'Desligue quando ainda estiverem um pouco úmidos: eles terminam de cozinhar no calor da frigideira.', 'Coma com o pão e a banana.']},
  cuscuz: {n: 'Cuscuz com ovos', t: 12, itens: [['flocao', 60, 1], ['ovo', 2], ['manteiga', 5]],
    prep: ['Num prato fundo, misture o flocão com uma pitada de sal e 60 ml de água (metade de um copo pequeno). Deixe hidratar por 5 minutos.', 'Coloque na cuscuzeira com água embaixo e cozinhe por 8 minutos depois que começar a sair vapor. Sem cuscuzeira: cubra o prato e leve 2 minutos ao micro-ondas.', 'Enquanto isso, frite ou mexa os ovos numa frigideira.', 'Passe a manteiga no cuscuz quente e sirva com os ovos.']},
  pfFrango: {n: 'Arroz, feijão e frango desfiado', t: 5, base: ['arrozB', 'feijaoB', 'frangoB'], itens: [['arroz', 200, 1], ['feijao', 140], ['frango', 140], ['legumes', 1], ['oleo', 5]],
    prep: ['Monte o prato com o arroz, o feijão e o frango já prontos da geladeira.', 'Aqueça no micro-ondas por 2 a 3 minutos, mexendo na metade do tempo.', 'Complete com os legumes ou a salada e tempere com o óleo e sal.'],
    obs: 'Legumes sem trabalho: cenoura ralada, tomate picado, alface, repolho fatiado fino.'},
  pfMoida: {n: 'Arroz, feijão e carne moída', t: 5, base: ['arrozB', 'feijaoB', 'moidaB'], itens: [['arroz', 200, 1], ['feijao', 140], ['moida', 120], ['legumes', 1]],
    prep: ['Monte o prato com o arroz, o feijão e a carne já prontos da geladeira.', 'Aqueça no micro-ondas por 2 a 3 minutos, mexendo na metade do tempo.', 'Complete com os legumes ou a salada.']},
  pfLentilha: {n: 'Lentilha com arroz e ovos cozidos', t: 15, base: ['lentilhaB', 'arrozB'], itens: [['lentilha', 200], ['arroz', 150, 1], ['ovo', 2], ['legumes', 1]],
    prep: ['Coloque os ovos numa panela pequena e cubra com água fria.', 'Leve ao fogo alto. Quando ferver, conte 9 minutos.', 'Passe os ovos para água fria e descasque.', 'Aqueça a lentilha e o arroz e monte o prato com os ovos cortados ao meio e os legumes.'],
    obs: 'Cozinhe 6 ovos de uma vez: com casca, duram 5 dias na geladeira.'},
  mexidao: {n: 'Mexidão de arroz com frango e ovo', t: 10, base: ['arrozB', 'frangoB'], itens: [['arroz', 180, 1], ['frango', 100], ['ovo', 1], ['legumes', 1], ['oleo', 5]],
    prep: ['Aqueça o óleo numa frigideira grande em fogo médio.', 'Junte os legumes picados (cenoura ralada, tomate, o que tiver) e refogue 2 minutos.', 'Junte o arroz e o frango já prontos e mexa até esquentar.', 'Abra um espaço no meio, quebre o ovo ali e mexa até cozinhar. Misture tudo.', 'Acerte o sal.']},
  bolonhesa: {n: 'Macarrão com carne moída', t: 15, base: ['moidaB'], itens: [['macarrao', 100, 1], ['moida', 120], ['molho', 80]],
    prep: ['Ferva bastante água numa panela com uma colher de chá de sal.', 'Coloque o macarrão e cozinhe pelo tempo da embalagem (uns 8 a 10 minutos), mexendo no começo para não grudar.', 'Enquanto isso, aqueça a carne moída pronta com o molho de tomate em outra panela.', 'Escorra o macarrão e misture com o molho.']},
  omelete: {n: 'Omelete de queijo com batata-doce', t: 20, itens: [['ovo', 3], ['queijo', 30], ['tomate', 1], ['oleo', 5], ['batatad', 250, 1]],
    prep: ['Lave a batata-doce, fure com um garfo e leve ao micro-ondas por 6 a 8 minutos, virando na metade. Está pronta quando o garfo entra fácil. Outro jeito: cozinhe em água fervente por 20 minutos.', 'Bata os ovos com uma pitada de sal. Pique o tomate.', 'Aqueça o óleo numa frigideira antiaderente em fogo baixo e despeje os ovos.', 'Quando as bordas firmarem, espalhe o queijo e o tomate em metade da omelete.', 'Dobre ao meio, tampe e deixe 1 minuto para derreter o queijo.']},
  paoOvo: {n: 'Pão com ovo e queijo', t: 6, itens: [['pao', 1], ['ovo', 2], ['queijo', 20]],
    prep: ['Frite ou mexa os ovos numa frigideira antiaderente, com uma pitada de sal.', 'Coloque o queijo por cima dos ovos ainda na frigideira e tampe por 30 segundos.', 'Abra o pão e recheie.']},
  vitamina: {n: 'Vitamina de banana, aveia e pasta de amendoim', t: 4, itens: [['leite', 300], ['banana', 1], ['aveia', 30, 1], ['pasta', 15]],
    prep: ['Coloque tudo no liquidificador.', 'Bata por 30 segundos. Se quiser gelada, use a banana congelada ou junte 3 pedras de gelo.']},
  sanduSardinha: {n: 'Sanduíche de sardinha', t: 5, itens: [['sardinha', 1], ['pao', 1], ['tomate', 1]],
    prep: ['Escorra o óleo da lata e amasse a sardinha com um garfo. A espinha é macia e pode comer.', 'Misture o tomate picado e, se quiser, um pouco de cebola e limão.', 'Recheie o pão.']},
  iogurteAveia: {n: 'Iogurte com banana e aveia', t: 2, itens: [['iogurte', 170], ['banana', 1], ['aveia', 20]],
    prep: ['Coloque o iogurte numa tigela.', 'Corte a banana por cima e polvilhe a aveia.']},
  ovosFruta: {n: 'Ovos cozidos e banana', t: 12, itens: [['ovo', 2], ['banana', 1]],
    prep: ['Cubra os ovos com água fria numa panela pequena e leve ao fogo alto.', 'Quando ferver, conte 9 minutos.', 'Passe para água fria, descasque e tempere com sal.'],
    obs: 'Se já tiver ovos cozidos na geladeira, é só descascar.'},
  shake: {n: 'Shake de whey com leite e banana', t: 3, itens: [['whey', 1], ['leite', 250], ['banana', 1]],
    prep: ['Bata tudo no liquidificador por 20 segundos.', 'Sem liquidificador: misture o whey com o leite numa garrafa, chacoalhe e coma a banana à parte.']}
};

// Dicas para quando não dá para seguir o cardápio. regra = a ideia em uma frase; faz = o que escolher; evita = onde ir com calma.
// Alimentos para registrar pelo peso da balança. kcal e p (proteína, g) por 1 g (ou 1 ml quando ml: 1).
export const PESAR = {
  arroz: {n: 'Arroz branco cozido', kcal: 1.30, p: 0.025},
  arrozInt: {n: 'Arroz integral cozido', kcal: 1.24, p: 0.026},
  feijao: {n: 'Feijão cozido (com caldo)', kcal: 0.76, p: 0.048},
  lentilha: {n: 'Lentilha cozida', kcal: 0.93, p: 0.063},
  macarraoC: {n: 'Macarrão cozido', kcal: 1.30, p: 0.045},
  macarrao: {n: 'Macarrão cru', kcal: 3.6, p: 0.12},
  cuscuz: {n: 'Cuscuz de milho pronto', kcal: 1.13, p: 0.022},
  aveia: {n: 'Aveia em flocos', kcal: 3.85, p: 0.14},
  paoFr: {n: 'Pão francês', kcal: 3.0, p: 0.08},
  paoForma: {n: 'Pão de forma', kcal: 2.53, p: 0.12},
  batata: {n: 'Batata inglesa cozida', kcal: 0.52, p: 0.012},
  batatad: {n: 'Batata-doce cozida', kcal: 0.77, p: 0.006},
  mandioca: {n: 'Mandioca cozida', kcal: 1.25, p: 0.006},
  frango: {n: 'Frango desfiado ou cozido (peito)', kcal: 1.60, p: 0.31},
  frangoG: {n: 'Peito de frango grelhado', kcal: 1.59, p: 0.32},
  sobrecoxa: {n: 'Sobrecoxa de frango assada, sem pele', kcal: 2.3, p: 0.29},
  moida: {n: 'Carne moída refogada', kcal: 2.2, p: 0.27},
  bife: {n: 'Bife bovino grelhado (patinho, alcatra)', kcal: 2.2, p: 0.33},
  porco: {n: 'Lombo de porco assado', kcal: 2.1, p: 0.35},
  tilapia: {n: 'Filé de tilápia grelhado', kcal: 1.28, p: 0.26},
  atum: {n: 'Atum em lata, escorrido', kcal: 1.66, p: 0.26},
  sardinha: {n: 'Sardinha em lata, escorrida', kcal: 2.0, p: 0.24},
  linguica: {n: 'Linguiça de frango grelhada', kcal: 2.4, p: 0.18},
  ovo: {n: 'Ovo (sem a casca)', kcal: 1.43, p: 0.13},
  queijo: {n: 'Queijo muçarela', kcal: 3.0, p: 0.23},
  queijoB: {n: 'Queijo minas frescal', kcal: 2.64, p: 0.17},
  iogurte: {n: 'Iogurte natural', kcal: 0.6, p: 0.035},
  leite: {n: 'Leite integral', kcal: 0.6, p: 0.032, ml: 1},
  whey: {n: 'Whey em pó', kcal: 4.0, p: 0.8},
  pasta: {n: 'Pasta de amendoim', kcal: 6.0, p: 0.25},
  amendoim: {n: 'Amendoim torrado', kcal: 6.06, p: 0.22},
  banana: {n: 'Banana (sem a casca)', kcal: 0.92, p: 0.013},
  maca: {n: 'Maçã', kcal: 0.56, p: 0.003},
  laranja: {n: 'Laranja (sem a casca)', kcal: 0.37, p: 0.01},
  abacate: {n: 'Abacate', kcal: 0.96, p: 0.012},
  oleo: {n: 'Óleo ou azeite', kcal: 8.84, p: 0, ml: 1},
  manteiga: {n: 'Manteiga', kcal: 7.3, p: 0.004},
  acucar: {n: 'Açúcar', kcal: 3.87, p: 0},
  chocolate: {n: 'Chocolate ao leite', kcal: 5.4, p: 0.07}
};

export const DICAS = [
  {n: 'Usando a balança de cozinha', regra: 'Pese por algumas semanas para treinar o olho. Depois não precisa pesar tudo.',
    faz: ['Coloque o prato vazio na balança e aperte o botão de zerar (tara). Aí coloque a comida.', 'Arroz, feijão, frango e carne: pese já cozidos, como estão nas receitas.', 'Macarrão, aveia e flocão de milho: pese crus, antes de preparar.', 'Ao pesar, repare quantas colheres deu. Na próxima vez você já sabe a medida sem a balança.', 'Comeu algo fora do cardápio? Use "Registrar pelo peso" na aba Hoje: escolha o alimento e digite os gramas.'],
    evita: ['Pesar salada e legumes: têm tão poucas calorias que não vale o trabalho.', 'Marcar a refeição do cardápio e também registrar o mesmo prato pelo peso: conta duas vezes.']},
  {n: 'Restaurante por quilo ou self-service', regra: 'Monte o prato começando pela proteína.',
    faz: ['Primeiro a proteína: carne, frango, peixe ou ovos, numa porção do tamanho da sua mão aberta (uns 150 g).', 'Depois arroz e feijão: 4 colheres de arroz e 1 concha de feijão.', 'Complete metade do prato com salada e legumes.', 'Para beber: água ou refrigerante zero.'],
    evita: ['Fritos e empanados (batata frita, bife à milanesa, pastel).', 'Massas com molho branco, maionese e farofa: pouca proteína e muita caloria.', 'Repetir o prato. Se ainda tiver fome, repita só a proteína e a salada.']},
  {n: 'Prato feito ou marmita', regra: 'Peça o que tem carne grelhada ou ovo e troque a fritura.',
    faz: ['PF de frango grelhado, bife, peixe ou omelete.', 'Peça para trocar a batata frita por salada ou legumes.', 'Se a marmita vier com muito arroz, coma a carne e o feijão inteiros e deixe parte do arroz.'],
    evita: ['Parmegiana, milanesa e strogonoff todo dia: são os mais calóricos do cardápio.']},
  {n: 'Lanchonete e hambúrguer', regra: 'O lanche pode; o combo é que pesa.',
    faz: ['Hambúrguer simples ou duplo, ou sanduíche de frango grelhado. Dois hambúrgueres de carne valem mais que um com bacon e molho.', 'Bebida zero ou água.', 'Se quiser batata, peça a pequena ou divida.'],
    evita: ['Combo com batata grande e refrigerante normal: dobra as calorias sem dar proteína.', 'Milk-shake e sobremesa junto. Escolha um dia para isso, não todo lanche.', 'Molhos extras e maionese à vontade.']},
  {n: 'Pizzaria', regra: 'Duas ou três fatias, e proteína nas outras refeições do dia.',
    faz: ['Sabores com frango, atum, carne ou marguerita.', 'Coma devagar e pare na terceira fatia. Espere 10 minutos antes de pegar outra.', 'No resto do dia, capriche na proteína e nos legumes.'],
    evita: ['Borda recheada e pizza doce.', 'Quatro queijos e calabresa em todas as fatias: são as mais gordas.']},
  {n: 'Churrasco', regra: 'É uma das melhores refeições fora de casa: fique na carne e na salada.',
    faz: ['Frango, alcatra, maminha, picanha sem a capa de gordura, coração.', 'Vinagrete e salada à vontade.', 'Um pouco de arroz ou farofa, se quiser.'],
    evita: ['Linguiça e pão de alho em quantidade.', 'Maionese de batata.', 'Passar a tarde beliscando sem perceber quanto comeu: monte um prato.']},
  {n: 'Fome de noite', regra: 'Beba água, espere 10 minutos e, se a fome continuar, coma proteína leve.',
    faz: ['2 ovos cozidos: 140 kcal e 12 g de proteína.', 'Iogurte natural com 2 colheres de aveia: 180 kcal e 9 g.', 'Leite com uma dose de whey: 240 kcal e 30 g.', 'Banana com uma colher de pasta de amendoim: 180 kcal e 5 g.', 'Pão com ovo: 220 kcal e 10 g.'],
    evita: ['Bolacha, salgadinho e doce: não matam a fome e você come o pacote.', 'Comer em pé na frente da geladeira ou com o celular na mão. Sente e coma num prato.'],
    obs: 'Comer de noite não engorda por si só: o que conta é o total do dia. Mas fome forte toda noite costuma ser sinal de que faltou comida durante o dia, principalmente proteína no almoço e no lanche.'},
  {n: 'Sem tempo ou sem comida pronta', regra: 'Tenha sempre um kit de emergência em casa.',
    faz: ['Kit no armário e na geladeira: ovos, sardinha ou atum em lata, aveia, pão, leite, banana e whey.', 'Em 5 minutos: ovos mexidos com pão, sanduíche de sardinha, vitamina de banana com aveia ou shake de whey.', 'Na rua: frango assado de padaria com arroz, sanduíche natural de frango, iogurte com fruta.', 'Congele porções de frango e carne moída: do congelador ao prato em 5 minutos de micro-ondas.'],
    evita: ['Pular a refeição e chegar em casa morrendo de fome: é quando a gente come qualquer coisa.', 'Miojo e salgado de padaria como refeição: quase nada de proteína.']},
  {n: 'Vontade de doce', regra: 'Coma o doce depois de uma refeição, em porção pequena, e não todo dia.',
    faz: ['Banana amassada com canela, 1 minuto no micro-ondas.', 'Iogurte natural com fruta e um fio de mel.', 'Dois quadradinhos de chocolate amargo.', 'Whey de chocolate batido com leite gelado.', 'Quer o doce de verdade? Uma ou duas vezes por semana, uma porção, sem culpa.'],
    evita: ['Doce com fome, no lugar da refeição: você come muito mais.', 'Ter estoque de doce em casa. Compre a porção do dia.']},
  {n: 'Festa e bebida', regra: 'Coma proteína antes de sair e intercale cada dose com água.',
    faz: ['Antes de sair, faça uma refeição normal com proteína.', 'Limite-se a duas ou três doses e beba um copo de água entre elas.', 'No dia seguinte, volte ao plano normalmente.'],
    evita: ['Compensar no outro dia ficando sem comer.', 'Beber em dia de treino pesado: o álcool atrapalha a recuperação do músculo e o sono.']},
  {n: 'Antes e depois do treino', regra: 'Não precisa de nada especial: basta não treinar de estômago vazio nem ficar horas sem comer depois.',
    faz: ['Uma a duas horas antes: carboidrato com um pouco de proteína, como banana e pão com ovo.', 'Até duas horas depois: uma refeição com proteína, que pode ser o almoço, a janta ou um shake.', 'A creatina pode ser a qualquer hora. O que importa é tomar todo dia.'],
    evita: ['Treinar logo depois de uma refeição grande.'],
    obs: 'A corrida curta de todo dia não pede comida especial. Se correr em jejum e se sentir fraco, coma uma banana antes.'},
  {n: 'O dia saiu do plano', regra: 'Um dia ruim não estraga a semana. O que estraga é desistir por causa dele.',
    faz: ['Na próxima refeição, volte ao normal.', 'Marque o que comeu mesmo assim, para a meta de proteína do dia.'],
    evita: ['Ficar sem comer para compensar.', 'Pensar que já que errou, pode errar o resto do dia.']}
];

export const SLOTS = ['Café da manhã', 'Almoço', 'Lanche', 'Jantar', 'Ceia'];
export const DIAS = {
  frango: {n: 'Dia do frango', ref: ['mingau', 'pfFrango', 'paoOvo', 'mexidao', 'iogurteAveia']},
  carne: {n: 'Dia da carne moída', ref: ['ovosPao', 'pfMoida', 'vitamina', 'bolonhesa', 'ovosFruta']},
  ovo: {n: 'Dia do ovo e da lentilha', ref: ['cuscuz', 'pfLentilha', 'sanduSardinha', 'omelete', 'shake']}
};
// Segunda a domingo.
export const SEMANA = ['frango', 'carne', 'ovo', 'frango', 'carne', 'ovo', 'frango'];
export const diaDaData = d => SEMANA[(d.getDay() + 6) % 7];

const arred = (f, q) => { const u = FOOD[f].u; return u === 'g' || u === 'ml' ? Math.max(10, Math.round(q / 10) * 10) : Math.max(1, Math.round(q)); };
export function qtd(f, q) {
  const F = FOOD[f];
  if (F.u === 'g' || F.u === 'ml') return `${q} ${F.u} de ${F.n}`;
  return `${q} ${q > 1 ? (F.np || F.n) : F.n}`;
}
// Monta o cardápio de um dia, ajustando arroz, macarrão, aveia etc. para chegar perto da meta de calorias.
export function plano(dia, alvoKcal) {
  const ids = DIAS[dia].ref;
  let fixo = 0, adj = 0;
  for (const id of ids) for (const [f, q, a] of MEALS[id].itens) { const k = FOOD[f].kcal * q; if (a) adj += k; else fixo += k; }
  const fator = alvoKcal && adj ? Math.min(1.8, Math.max(0.6, (alvoKcal - fixo) / adj)) : 1;
  const refs = ids.map((id, i) => {
    const M = MEALS[id];
    let kcal = 0, p = 0;
    const itens = M.itens.map(([f, q, a]) => { const qq = a ? arred(f, q * fator) : q; kcal += FOOD[f].kcal * qq; p += FOOD[f].p * qq; return {f, q: qq, txt: qtd(f, qq)}; });
    return {id, slot: i, n: M.n, t: M.t, itens, kcal: Math.round(kcal), p: Math.round(p)};
  });
  return {dia, nome: DIAS[dia].n, fator, refs, kcal: refs.reduce((a, r) => a + r.kcal, 0), p: refs.reduce((a, r) => a + r.p, 0)};
}
// Lista de compras da semana inteira, já convertida para o que se compra (cru, pacote, unidade).
export function compras(alvoKcal) {
  const tot = {};
  for (const dia of SEMANA) for (const r of plano(dia, alvoKcal).refs) for (const it of r.itens) tot[it.f] = (tot[it.f] || 0) + it.q;
  const out = [];
  for (const [f, q] of Object.entries(tot)) {
    const c = FOOD[f].compra;
    if (!c) continue;
    const v = q * c.f;
    let txt;
    if (c.t === 'kg') txt = v >= 1000 ? (Math.ceil(v / 250) * 250 / 1000).toString().replace('.', ',') + ' kg' : Math.ceil(v / 50) * 50 + ' g';
    else if (c.t === 'L') txt = (Math.ceil(v / 500) * 500 / 1000).toString().replace('.', ',') + ' L';
    else if (c.t === 'ovo') { const dz = Math.ceil(v / 6) / 2; txt = Math.ceil(v) + ' ovos (' + dz.toString().replace('.', ',') + (dz > 1 ? ' dúzias)' : ' dúzia)'); }
    else { const n = Math.ceil(v); txt = n + ' ' + ({un: n > 1 ? 'unidades' : 'unidade', lata: n > 1 ? 'latas' : 'lata', dose: n > 1 ? 'doses' : 'dose', pote: n > 1 ? 'potes' : 'pote', 'porção': n > 1 ? 'porções' : 'porção'})[c.t]; }
    out.push({id: f, cat: c.cat, n: c.n, txt});
  }
  const ordem = ['Açougue', 'Mercearia', 'Hortifruti', 'Laticínios', 'Padaria', 'Suplementos'];
  return out.sort((a, b) => ordem.indexOf(a.cat) - ordem.indexOf(b.cat) || a.n.localeCompare(b.n));
}

// Metas do dia a partir do peso, altura, idade e número de treinos (fórmula de Mifflin-St Jeor).
export function metas({peso, altura, idade, sexo, treinos, objetivo}) {
  if (!(peso > 0) || !(altura > 0) || !(idade > 0)) return null;
  const basal = 10 * peso + 6.25 * altura - 5 * idade + (sexo === 'f' ? -161 : 5);
  const fator = 1.25 + 0.05 * Math.min(6, Math.max(0, treinos || 0));
  const ajuste = {ganhar: 250, perder: -300}[objetivo] || 0;
  const kcal = Math.round((basal * fator + ajuste) / 50) * 50;
  const prot = Math.ceil(peso * (objetivo === 'perder' ? 2.0 : 1.8) / 5) * 5;
  const gord = Math.round(peso * 0.9 / 5) * 5;
  const carb = Math.max(0, Math.round((kcal - prot * 4 - gord * 9) / 4 / 5) * 5);
  return {kcal, prot, gord, carb, aguaL: Math.round(peso * 0.35) / 10, basal: Math.round(basal)};
}
