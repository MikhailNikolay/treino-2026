// Biblioteca de exercícios, treinos, níveis e conquistas.
// load: 'barra' (kg total da barra) · 'halter' (kg de cada halter) · 'corpo' (peso do corpo) · 'tempo' (segundos)

export const EX = {
  // ---- Treinos atuais ----
  supino: {n: 'Supino no chão com barra', g: 'Peito', load: 'barra', min: 8, max: 12, rest: 90, ini: 20,
    dica: 'Deitado no chão, joelhos dobrados. Desça a barra até os cotovelos encostarem no chão, com os cotovelos a uns 45° do corpo, e empurre. Desça em 2 a 3 segundos.',
    prog: 'Mais anilhas. Sem mais peso: pausa de 1 s com o cotovelo no chão.'},
  remadaB: {n: 'Remada curvada com barra', g: 'Costas', load: 'barra', min: 8, max: 12, rest: 90, ini: 20,
    dica: 'Tronco inclinado uns 45°, coluna reta. Puxe a barra em direção ao umbigo e junte as escápulas em cima. Não balance o tronco para ajudar.',
    prog: 'Mais anilhas. Sem mais peso: pausa de 1 s em cima.'},
  desenv: {n: 'Desenvolvimento militar com barra', g: 'Ombros', load: 'barra', min: 8, max: 12, rest: 90, ini: 20,
    dica: 'Em pé, barra na altura dos ombros, abdômen e glúteo firmes. Empurre para cima sem arquear a lombar.',
    prog: 'Mais anilhas.'},
  bulgaroH: {n: 'Agachamento búlgaro com halteres', g: 'Pernas', load: 'halter', lado: 1, min: 8, max: 12, rest: 75, ini: 10,
    dica: 'Pé de trás apoiado na cadeira, um halter em cada mão. Desça o joelho de trás em direção ao chão. Faça todas as repetições de um lado e depois do outro.',
    prog: 'Halteres mais pesados. Sem mais peso: descida em 3 s.'},
  elevLat: {n: 'Elevação lateral com halteres', g: 'Ombros', load: 'halter', min: 12, max: 20, rest: 45, ini: 5,
    dica: 'Peso leve. Braços quase esticados, suba até a altura dos ombros e segure 1 s. Se precisar dobrar o cotovelo ou balançar o tronco, o peso está alto demais.',
    prog: 'Só aumente o peso quando fizer 20 limpas.'},
  triF: {n: 'Tríceps francês com halter', g: 'Tríceps', load: 'halter', um: 1, min: 10, max: 15, rest: 60, ini: 10,
    dica: 'Um halter seguro com as duas mãos acima da cabeça. Cotovelos fixos apontando para a frente, desça o halter atrás da cabeça e suba.',
    prog: 'Halter mais pesado.'},
  roda: {n: 'Roda abdominal (ajoelhado)', g: 'Abdômen', load: 'corpo', min: 6, max: 12, rest: 60,
    dica: 'De joelhos, role a rodinha para a frente com o abdômen travado, sem deixar a lombar afundar. Vá só até onde consegue voltar sem dor na lombar.',
    prog: 'Ir mais longe. Depois, pausa de 1 s na frente.'},
  remadaInv: {n: 'Remada invertida na mesa', g: 'Costas', load: 'corpo', min: 6, max: 12, rest: 90,
    dica: 'Deite embaixo de uma mesa firme e pesada, segure na borda e puxe o peito até ela com o corpo reto. Teste a mesa antes: ela não pode virar. Se não tiver mesa segura, troque por remada unilateral com halter.',
    prog: 'Joelhos dobrados → pernas esticadas → pés em cima de uma cadeira.'},
  flexao: {n: 'Flexão nos suportes', g: 'Peito', load: 'corpo', min: 8, max: 15, rest: 75,
    dica: 'Mãos nos suportes de madeira, corpo em linha reta. Desça até o peito passar da linha das mãos e suba. Vá até sobrar 1 ou 2 repetições.',
    prog: 'Pés na cadeira → pausa de 1 s embaixo → mochila com peso nas costas.'},
  stiffB: {n: 'Stiff com barra', g: 'Posterior', load: 'barra', min: 10, max: 15, rest: 90, ini: 20,
    dica: 'Joelhos levemente dobrados, leve o quadril para trás com as costas retas até sentir alongar atrás da coxa. A barra desce rente às pernas.',
    prog: 'Mais anilhas. Sem mais peso: descida em 3 s.'},
  remadaU: {n: 'Remada unilateral com halter', g: 'Costas', load: 'halter', lado: 1, min: 10, max: 15, rest: 60, ini: 10,
    dica: 'Uma mão e um joelho apoiados na cadeira, costas retas. Puxe o halter até o quadril com o cotovelo junto ao corpo.',
    prog: 'Halter mais pesado. Sem mais peso: pausa de 2 s em cima.'},
  crucInv: {n: 'Crucifixo inverso com halteres', g: 'Ombros', load: 'halter', min: 12, max: 20, rest: 45, ini: 5,
    dica: 'Tronco inclinado à frente, abra os braços como asas até a altura dos ombros, cotovelos levemente dobrados. Peso leve. Trabalha a parte de trás do ombro e a postura.',
    prog: 'Pausa de 2 s em cima. Depois, halter mais pesado.'},
  rosca: {n: 'Rosca direta com halteres', g: 'Bíceps', load: 'halter', min: 8, max: 12, rest: 60, ini: 10,
    dica: 'Cotovelos colados no corpo, gire o pulso ao subir. Desça controlando, sem balançar.',
    prog: 'Halter mais pesado. Sem mais peso: descida em 3 s.'},
  prancha: {n: 'Prancha frontal', g: 'Abdômen', load: 'tempo', min: 30, max: 60, rest: 30,
    dica: 'Cotovelos embaixo dos ombros, glúteo e abdômen contraídos, quadril sem cair nem empinar.',
    prog: 'Mais tempo. Depois, elevar um pé.'},

  // ---- Exercícios do plano antigo (ficam para o histórico e para treino livre) ----
  agachB: {n: 'Agachamento com barra', g: 'Pernas', load: 'barra', min: 8, max: 12, rest: 90, ini: 20,
    dica: 'Barra nos trapézios, pés na largura dos ombros. Desça até as coxas ficarem paralelas ao chão.', prog: 'Mais anilhas.'},
  hipT: {n: 'Elevação de quadril com barra', g: 'Glúteo', load: 'barra', min: 10, max: 15, rest: 60, ini: 20,
    dica: 'Costas apoiadas no sofá, barra sobre o quadril. Suba até o tronco ficar alinhado e aperte o glúteo 1 s.', prog: 'Mais anilhas.'},
  pantU: {n: 'Panturrilha unilateral no degrau', g: 'Panturrilha', load: 'halter', lado: 1, um: 1, min: 12, max: 20, rest: 30, ini: 10,
    dica: 'Ponta do pé no degrau, halter na mão do mesmo lado. Desça o calcanhar ao máximo e suba na ponta.', prog: 'Halter mais pesado.'},
  mergulho: {n: 'Mergulho na cadeira', g: 'Tríceps', load: 'corpo', min: 10, max: 15, rest: 45,
    dica: 'Mãos na borda da cadeira atrás do corpo, desça até o cotovelo ficar em 90°.', prog: 'Pernas esticadas → pés em outra cadeira.'},
  afundoH: {n: 'Afundo reverso com halteres', g: 'Pernas', load: 'halter', lado: 1, min: 10, max: 12, rest: 60, ini: 10,
    dica: 'Passo para trás, desça o joelho de trás perto do chão e volte empurrando com o calcanhar da frente.', prog: 'Halteres mais pesados.'},
  subidaH: {n: 'Subida no degrau com halteres', g: 'Pernas', load: 'halter', lado: 1, min: 10, max: 12, rest: 60, ini: 10,
    dica: 'Pé inteiro em cima do degrau, suba empurrando com a perna de cima, sem impulso da de baixo.', prog: 'Degrau mais alto.'},
  stiffU: {n: 'Stiff unilateral com halter', g: 'Posterior', load: 'halter', lado: 1, um: 1, min: 10, max: 12, rest: 45, ini: 10,
    dica: 'Halter na mão oposta à perna de apoio. Leve o quadril para trás com a coluna reta.', prog: 'Halter mais pesado.'},
  soleo: {n: 'Panturrilha sentado', g: 'Panturrilha', load: 'barra', min: 15, max: 20, rest: 30, ini: 20,
    dica: 'Sentado, peso apoiado sobre as coxas perto do joelho. Suba na ponta dos pés.', prog: 'Mais peso.'},
  tibial: {n: 'Tibial na parede', g: 'Canela', load: 'corpo', min: 15, max: 20, rest: 30,
    dica: 'Costas na parede, calcanhares uns 30 cm à frente. Levante as pontas dos pés ao máximo.', prog: 'Mais lento.'},
  deadbug: {n: 'Dead bug', g: 'Abdômen', load: 'corpo', lado: 1, min: 8, max: 12, rest: 30,
    dica: 'Deitado, braços para cima e joelhos a 90°. Estenda braço e perna opostos sem tirar a lombar do chão.', prog: 'Segurar um peso.'},
  barraF: {n: 'Barra fixa', g: 'Costas', load: 'corpo', min: 4, max: 10, rest: 120,
    dica: 'Pegada um pouco mais aberta que os ombros. Puxe até o queixo passar da barra e desça controlando.', prog: 'Negativas → repetições completas.'},
  martelo: {n: 'Rosca martelo', g: 'Bíceps', load: 'halter', min: 10, max: 15, rest: 45, ini: 10,
    dica: 'Pegada neutra (polegar para cima), sem balançar o corpo.', prog: 'Halter mais pesado.'},
  pike: {n: 'Flexão pike (ombros)', g: 'Ombros', load: 'corpo', min: 6, max: 12, rest: 75,
    dica: 'Mãos no chão, quadril bem alto, corpo em V invertido. Dobre os cotovelos levando a cabeça em direção ao chão e empurre de volta.', prog: 'Pés em cima de uma cadeira.'},
  pranchaL: {n: 'Prancha lateral', g: 'Abdômen', load: 'tempo', lado: 1, min: 30, max: 45, rest: 30,
    dica: 'Apoio no antebraço, quadril alto, corpo em linha reta.', prog: 'Mais tempo.'}
};

// Os exercícios de cada treino estão em ordem de importância: com pouco tempo, ficam os primeiros.
export const WORKOUTS = {
  A: {nome: 'Treino A', foco: 'Peito, ombros e pernas', cor: 'lime',
    ex: [['supino', 4], ['remadaB', 4], ['desenv', 3], ['bulgaroH', 3], ['elevLat', 3], ['triF', 3], ['roda', 3]]},
  B: {nome: 'Treino B', foco: 'Costas, braços e posterior', cor: 'sky',
    ex: [['remadaInv', 4], ['flexao', 4], ['stiffB', 3], ['remadaU', 3], ['elevLat', 3], ['rosca', 3], ['crucInv', 2], ['prancha', 2]]}
};

export const TIERS = {
  20: {rot: '20 min', n: 3, max: 3},
  35: {rot: '35 min', n: 5, max: 3},
  50: {rot: '50 min', n: 99, max: 9}
};

export const WARMUP = [
  'Polichinelo ou corrida parada — 1 minuto',
  'Círculos com os braços — 10 para cada lado',
  'Agachamento lento sem peso — 10',
  'Uma série leve do primeiro exercício, com metade do peso'
];

// Trocas possíveis quando falta equipamento ou o exercício incomoda.
export const ALT = {
  supino: ['flexao', 'mergulho'], remadaB: ['remadaU', 'remadaInv'], desenv: ['pike'], bulgaroH: ['afundoH', 'agachB', 'subidaH'],
  triF: ['mergulho'], roda: ['prancha', 'deadbug'], remadaInv: ['remadaB', 'barraF'], flexao: ['supino', 'mergulho'],
  stiffB: ['stiffU', 'hipT'], remadaU: ['remadaB'], rosca: ['martelo'], prancha: ['roda', 'pranchaL', 'deadbug']
};

// Missões da semana: três por semana, escolhidas em rodízio. val(w) recebe os números da semana.
export const MISSOES = [
  {id: 'pr2', n: 'Bater 2 recordes pessoais', meta: 2, val: w => w.prs},
  {id: 'esf', n: 'Marcar o esforço de 20 séries', meta: 20, val: w => w.esf},
  {id: 'ab', n: 'Fazer o Treino A e o Treino B', meta: 2, val: w => (w.ws.has('A') ? 1 : 0) + (w.ws.has('B') ? 1 : 0)},
  {id: 'km', n: 'Somar 10 km de cárdio', meta: 10, val: w => Math.floor(w.km * 10) / 10},
  {id: 'longo', n: 'Fazer um treino de 50 minutos', meta: 1, val: w => w.longo},
  {id: 'series', n: 'Completar 50 séries', meta: 50, val: w => w.series},
  {id: 'dias', n: 'Ficar ativo em 5 dias', meta: 5, val: w => w.dias.size}
];

export const LEVELS = ['Iniciante', 'Aquecendo', 'Constante', 'Dedicado', 'Firme', 'Forte', 'Atleta', 'Imparável', 'Máquina', 'Elite', 'Lenda'];

// val(stats) devolve o progresso atual; meta é o alvo.
export const BADGES = [
  {id: 't1', n: 'Primeiro passo', d: 'Concluir 1 treino', i: 'dumbbell', meta: 1, val: s => s.tot.treinos},
  {id: 't10', n: 'Pegando o ritmo', d: 'Concluir 10 treinos', i: 'dumbbell', meta: 10, val: s => s.tot.treinos},
  {id: 't25', n: 'Hábito formado', d: 'Concluir 25 treinos', i: 'dumbbell', meta: 25, val: s => s.tot.treinos},
  {id: 't50', n: 'Meio cento', d: 'Concluir 50 treinos', i: 'dumbbell', meta: 50, val: s => s.tot.treinos},
  {id: 't100', n: 'Centenário', d: 'Concluir 100 treinos', i: 'dumbbell', meta: 100, val: s => s.tot.treinos},
  {id: 's3', n: 'Faísca', d: 'Sequência de 3 dias ativos', i: 'flame', meta: 3, val: s => s.best},
  {id: 's7', n: 'Chama acesa', d: 'Sequência de 7 dias ativos', i: 'flame', meta: 7, val: s => s.best},
  {id: 's14', n: 'Fogo alto', d: 'Sequência de 14 dias ativos', i: 'flame', meta: 14, val: s => s.best},
  {id: 's30', n: 'Incêndio', d: 'Sequência de 30 dias ativos', i: 'flame', meta: 30, val: s => s.best},
  {id: 's100', n: 'Inapagável', d: 'Sequência de 100 dias ativos', i: 'flame', meta: 100, val: s => s.best},
  {id: 'w1', n: 'Semana cheia', d: 'Bater a meta de força em 1 semana', i: 'target', meta: 1, val: s => s.semanasMeta},
  {id: 'w4', n: 'Mês fechado', d: 'Bater a meta em 4 semanas seguidas', i: 'target', meta: 4, val: s => s.bestSemanas},
  {id: 'w12', n: 'Trimestre de ferro', d: 'Bater a meta em 12 semanas seguidas', i: 'target', meta: 12, val: s => s.bestSemanas},
  {id: 'sp1', n: 'Semana perfeita', d: 'Completar as 3 missões de uma semana', i: 'check', meta: 1, val: s => s.semanasPerfeitas},
  {id: 'sp5', n: 'Cinco estrelas', d: 'Ter 5 semanas perfeitas', i: 'check', meta: 5, val: s => s.semanasPerfeitas},
  {id: 'r1', n: 'Mais forte', d: 'Bater 1 recorde pessoal', i: 'trophy', meta: 1, val: s => s.prs.length},
  {id: 'r10', n: 'Colecionador', d: 'Bater 10 recordes pessoais', i: 'trophy', meta: 10, val: s => s.prs.length},
  {id: 'r50', n: 'Fora da curva', d: 'Bater 50 recordes pessoais', i: 'trophy', meta: 50, val: s => s.prs.length},
  {id: 'c10', n: 'Fôlego', d: 'Fazer cárdio em 10 dias', i: 'pulse', meta: 10, val: s => s.tot.cardioDias},
  {id: 'c50', n: 'Motor', d: 'Fazer cárdio em 50 dias', i: 'pulse', meta: 50, val: s => s.tot.cardioDias},
  {id: 'k42', n: 'Maratona somada', d: 'Somar 42 km corridos', i: 'pulse', meta: 42, val: s => Math.floor(s.tot.km)},
  {id: 'b4', n: 'Na balança', d: 'Registrar o peso em 4 semanas diferentes', i: 'chart', meta: 4, val: s => s.tot.pesagens},
  {id: 'b12', n: 'De olho na evolução', d: 'Registrar o peso em 12 semanas diferentes', i: 'chart', meta: 12, val: s => s.tot.pesagens},
  {id: 'p7', n: 'Bem alimentado', d: 'Bater a meta de proteína em 7 dias', i: 'food', meta: 7, val: s => s.tot.protDias},
  {id: 'p30', n: 'Disciplina no prato', d: 'Bater a meta de proteína em 30 dias', i: 'food', meta: 30, val: s => s.tot.protDias},
  {id: 'v10', n: '10 toneladas', d: 'Levantar 10.000 kg no total', i: 'bolt', meta: 10000, val: s => Math.floor(s.tot.volume)},
  {id: 'v100', n: '100 toneladas', d: 'Levantar 100.000 kg no total', i: 'bolt', meta: 100000, val: s => Math.floor(s.tot.volume)}
];
