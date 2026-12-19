export type Answers = Record<number, string[]>;
export const TOTAL_STEPS = 21;
export const questions: Record<number, { eyebrow: string; title: string; description: string; options: string[]; multi?: boolean }> = {
  2: { eyebrow: 'SEU PONTO DE PARTIDA', title: 'O que mais te trava hoje?', description: 'Não existe resposta certa. Existe o seu momento.', options: ['Não sei por onde começar', 'Falta de tempo na rotina', 'Não consigo manter a constância', 'Acho que preciso de uma academia', 'Tenho receio de não acompanhar'] },
  3: { eyebrow: 'VAMOS REPENSAR ISSO', title: 'Para começar, você acha que precisa de equipamento oficial?', description: 'Queremos entender como você enxerga essa preparação.', options: ['Sim, acho que é indispensável', 'Talvez, ainda tenho dúvidas', 'Não, posso começar com o que tenho'] },
  4: { eyebrow: 'SUA ROTINA', title: 'Como estão seus treinos hoje?', description: 'Pense nas suas últimas semanas, sem se cobrar.', options: ['Ainda não estou treinando', 'Treino de vez em quando', 'Já treino com frequência', 'Treino, mas sem uma direção clara'] },
  5: { eyebrow: 'ESPAÇO NA AGENDA', title: 'Quantos dias por semana você pode reservar?', description: 'Escolha o que realmente cabe na sua vida hoje.', options: ['2 dias por semana', '3 dias por semana', '4 dias por semana', '5 dias ou mais por semana'] },
  6: { eyebrow: 'SEU TEMPO CONTA', title: 'Quanto tempo você tem por treino?', description: 'Uma rotina possível começa com um tempo realista.', options: ['15 a 20 minutos', '20 a 30 minutos', '30 a 45 minutos', '45 minutos ou mais'] },
  7: { eyebrow: 'SUA CASA, SEU COMEÇO', title: 'O que você tem disponível em casa?', description: 'Marque tudo que se aplica. Equipamento oficial não é necessário.', multi: true, options: ['Um pequeno espaço livre', 'Uma cadeira ou banco firme', 'Uma mochila para adaptar cargas', 'Halteres ou elásticos', 'Acesso a uma área para caminhar ou correr', 'Apenas meu peso corporal'] },
  8: { eyebrow: 'SUA EXPERIÊNCIA', title: 'Como é sua relação com corrida e força?', description: 'Isso ajuda a organizar um ponto de partida adequado.', options: ['Estou começando nos dois', 'Já corro, mas faço pouca força', 'Faço força, mas corro pouco', 'Já pratico corrida e força'] },
  17: { eyebrow: 'SUA INTENÇÃO', title: 'O que você quer priorizar nesses 27 dias?', description: 'Escolha o objetivo que mais faz sentido para você.', options: ['Criar uma rotina de treino', 'Conhecer o treino híbrido', 'Organizar minha preparação para uma primeira prova', 'Retomar os treinos com direção'] },
  18: { eyebrow: 'UM PASSO À FRENTE', title: 'O que pode dificultar seu desafio?', description: 'Reconhecer um obstáculo é uma forma de se preparar.', options: ['Uma agenda cheia', 'Desânimo ou falta de constância', 'Dúvidas sobre os exercícios', 'Cansaço e recuperação', 'Pouco espaço em casa'] },
};
export const stages = [
  { name: 'Diagnóstico', verb: 'Entenda seu começo.', description: 'Olhe para sua rotina, sua experiência e o que você tem disponível. Antes de treinar, entenda de onde está partindo.', detail: 'Seu ponto de partida é a referência — não o ritmo de outra pessoa.', icon: 'scan' },
  { name: 'Direcionamento', verb: 'Dê uma direção ao treino.', description: 'Organize os dias, o tempo e as adaptações para casa. Uma estrutura clara para tirar a preparação do campo das ideias.', detail: 'Uma rotina que cabe na sua vida é o primeiro passo para seguir.', icon: 'compass' },
  { name: 'Desenvolvimento', verb: 'Construa, um treino por vez.', description: 'Explore força, resistência e movimentos de treino híbrido com progressão e atenção aos seus limites.', detail: 'Ajuste a intensidade, respeite a recuperação e evite pular etapas.', icon: 'trend' },
  { name: 'Desafio', verb: 'Conecte o que você praticou.', description: 'Finalize a jornada com um desafio adaptável em casa. Registre sua experiência e observe o que aprendeu ao longo dos 27 dias.', detail: 'Não é uma prova oficial. É um convite para conhecer seu próprio percurso.', icon: 'flag' },
];
export const plans = {
  basic: { name: 'Básico', price: '19,90', features: ['Estrutura de treinos para os 27 dias', 'Adaptações para treinar em casa', 'Orientações de intensidade e recuperação', 'Checklist de conclusão dos treinos'] },
  complete: { name: 'Completo', price: '37,90', features: ['Tudo que está no Básico', 'Guia de organização semanal', 'Registro de progresso e percepção de esforço', 'Orientações para o desafio final em casa'] },
};
export type Plan = keyof typeof plans;
export function canAdvance(step: number, answers: Answers, committed: boolean, plan: Plan | null): boolean {
  if (questions[step]) return (answers[step]?.length ?? 0) > 0;
  if (step === 16) return committed;
  if (step === 20) return plan !== null;
  return true;
}
export function selectAnswer(answers: Answers, step: number, option: string): Answers {
  const current = answers[step] ?? [];
  const value = questions[step]?.multi ? (current.includes(option) ? current.filter(item => item !== option) : [...current, option]) : [option];
  return { ...answers, [step]: value };
}
export function getDiagnosis(answers: Answers) {
  const experience = answers[8]?.[0] ?? 'Experiência não informada';
  const starting = experience === 'Estou começando nos dois';
  return {
    routine: answers[4]?.[0] ?? 'Rotina não informada',
    days: answers[5]?.[0] ?? 'Dias não informados',
    time: answers[6]?.[0] ?? 'Tempo não informado',
    experience,
    point: starting ? 'Construção da base' : 'Organização da preparação',
    guidance: starting ? 'Seu começo pede familiarização com os movimentos, intensidade confortável e espaço para recuperar. A proposta é construir uma base, sem apressar etapas.' : 'Sua experiência pode servir de base para organizar corrida e força na mesma rotina. A proposta é adaptar a preparação ao seu tempo e respeitar sua recuperação.',
    equipment: (answers[7] ?? []).join(' · '),
  };
}
