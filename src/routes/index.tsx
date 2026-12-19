import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronRight, Compass, Flag, House, ScanLine, ShieldCheck, Timer, TrendingUp, Zap } from 'lucide-react';
import { canAdvance, getDiagnosis, plans, questions, selectAnswer, stages, TOTAL_STEPS, type Answers, type Plan } from '@/lib/quiz';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Método READY 4D — 27 Dias | Seu próximo começo' },
    { name: 'description', content: 'Preparação estilo Hyrox em casa, rumo à sua primeira prova. Conheça seu ponto de partida e organize 27 dias de treino híbrido.' },
    { property: 'og:title', content: 'Método READY 4D — 27 Dias' },
    { property: 'og:description', content: 'Do primeiro treino à primeira linha de chegada. Comece seu diagnóstico de treino híbrido em casa.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: ReadyQuiz,
});
const stageIcons = [ScanLine, Compass, TrendingUp, Flag];
function ReadyQuiz() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Answers>({});
  const [committed, setCommitted] = useState(false);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [loadingTick, setLoadingTick] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const diagnosis = getDiagnosis(answers);
  const question = questions[step];
  const allowed = canAdvance(step, answers, committed, plan);
  useEffect(() => { setHydrated(true); }, []);
  useEffect(() => {
    if (step !== 14 || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setLoadingTick(tick => Math.min(tick + 1, 3)), 850);
    return () => window.clearInterval(timer);
  }, [step, paused]);
  useEffect(() => { if (step === 14 && loadingTick === 3 && !paused) setStep(15); }, [loadingTick, step, paused]);
  const go = (next: number) => {
    if (next === 14) { setLoadingTick(0); setPaused(false); }
    setStep(next);
    window.scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => headingRef.current?.focus());
  };
  const title = (text: string, eyebrow: string) => <><p className="eyebrow">{eyebrow}</p><h1 ref={headingRef} tabIndex={-1} className="screen-title">{text}</h1></>;
  const summary = () => <div className="summary-grid"><div><Timer size={17}/><span>Tempo por treino</span><strong>{diagnosis.time}</strong></div><div><Zap size={17}/><span>Disponibilidade</span><strong>{diagnosis.days}</strong></div><div><TrendingUp size={17}/><span>Rotina atual</span><strong>{diagnosis.routine}</strong></div><div><Flag size={17}/><span>Experiência</span><strong>{diagnosis.experience}</strong></div></div>;
  return <div className="app-shell" data-testid={hydrated ? 'quiz-ready' : 'quiz-loading'}>
    <header className="site-header"><div className="wordmark" aria-label="READY 4D — 27 Dias">READY<span>4D</span><small>27 DIAS</small></div><span className="header-label"><span className="status-dot"/> SEU PRÓXIMO COMEÇO</span></header>
    <main className={`quiz-shell ${step === 1 ? 'is-cover' : ''}`}>
      <div className="progress-area"><div className="progress-top"><button className="back-button" onClick={() => go(step - 1)} disabled={step === 1} aria-label="Voltar uma etapa"><ArrowLeft size={16}/><span>Voltar</span></button><span className="step-count"><b>{String(step).padStart(2, '0')}</b><span>/</span>21</span></div><div className="progress-track" role="progressbar" aria-label="Progresso do diagnóstico" aria-valuenow={step} aria-valuemin={1} aria-valuemax={21}><div style={{ width: `${step / TOTAL_STEPS * 100}%` }}/></div></div>
      <section key={step} className="screen-content" aria-label={`Etapa ${step} de 21`}>
        {step === 1 && <>
          <div className="intro-badge"><span className="status-dot"/> MÉTODO READY 4D <span className="badge-divider"/> 27 DIAS</div>
          <h1 ref={headingRef} tabIndex={-1} className="cover-title">SEU PRIMEIRO<br/>PASSO COMEÇA<br/><span>EM CASA.</span></h1>
          <p className="cover-subtitle">Comece em casa sua preparação<br className="desktop-break"/> estilo Hyrox em <strong>27 dias.</strong></p>
          <p className="cover-description">Um desafio de treino híbrido, organizado e progressivo. Sem academia. Sem equipamento oficial. Com um ponto de partida: você.</p>
          <div className="journey-art" aria-label="27 dias. Quatro etapas. Um novo começo."><div className="track-lines"><i/><i/><i/></div><span className="art-kicker">O SEU PRÓXIMO CAPÍTULO</span><div className="art-number">27<span>DIAS<br/><small>UM DIA DE CADA VEZ.</small></span></div><div className="art-bottom"><span>4 ETAPAS. UM NOVO COMEÇO.</span><ArrowRight size={20}/></div></div>
          <div className="benefit-row"><span><House size={15}/>Em casa</span><span><Timer size={15}/>No seu ritmo</span><span><Zap size={15}/>Treino híbrido</span></div>
        </>}
        {question && <>{title(question.title, question.eyebrow)}<p className="description">{question.description}</p><div className="options" role="group" aria-label={question.title}>{question.options.map((option, index) => { const selected = answers[step]?.includes(option) ?? false; return <button key={option} className={`option ${selected ? 'selected' : ''}`} aria-pressed={selected} onClick={() => setAnswers(current => selectAnswer(current, step, option))}><span className="option-index">{String(index + 1).padStart(2, '0')}</span><span>{option}</span><span className="selection-indicator">{selected && <Check size={14}/>}</span></button>; })}</div><p className="selection-note">{question.multi ? 'Você pode escolher mais de uma opção.' : 'Selecione uma opção para continuar.'}</p></>}
        {step === 9 && <>{title('Não é só treinar. É saber por onde seguir.', 'CONHEÇA O MÉTODO')}<p className="description">Quatro etapas que dão estrutura à sua preparação. Esse é o READY 4D.</p><div className="stage-list">{stages.map((stage, index) => { const Icon = stageIcons[index] ?? Flag; return <div className="stage-row" key={stage.name}><div className="stage-icon"><Icon size={22}/></div><div><small>0{index + 1}</small><h2>{stage.name}</h2><p>{stage.verb}</p></div><ChevronRight size={18}/></div>; })}</div><div className="note"><ShieldCheck size={20}/><p>Organização e progressão, com respeito ao seu ponto de partida.</p></div></>}
        {step >= 10 && step <= 13 && (() => { const index = step - 10; const stage = stages[index]; const Icon = stageIcons[index] ?? Flag; if (!stage) return null; return <>{title(stage.name, `O MÉTODO · ${index + 1}ª ETAPA`)}<div className="mechanism-art"><span>0{index + 1}</span><Icon size={74} strokeWidth={1}/></div><h2 className="section-title">{stage.verb}</h2><p className="description">{stage.description}</p><div className="note"><Check size={20}/><p>{stage.detail}</p></div><div className="mini-stages">{stages.map((s, i) => <span className={i === index ? 'active' : ''} key={s.name}>{i + 1}<small>{s.name}</small></span>)}</div></>; })()}
        {step === 14 && <div className="loading-screen">{title('Conectando seus pontos.', 'SEU DIAGNÓSTICO')}<div className={`loading-orbit ${paused ? 'paused' : ''}`}><ScanLine size={46}/></div><p className="description">Organizando suas respostas para entender um começo que faça sentido para você.</p><div className="loading-messages" aria-live="polite">{['Entendendo sua rotina', 'Considerando seu tempo disponível', 'Organizando seu ponto de partida'].map((message, i) => <p key={message} className={i <= loadingTick ? 'done' : ''}><Check size={17}/>{message}</p>)}</div><button className="text-button" onClick={() => setPaused(value => !value)}>{paused ? 'Retomar análise' : 'Pausar análise'}</button></div>}
        {step === 15 && <>{title('Seu começo tem uma direção.', 'DIAGNÓSTICO PERSONALIZADO')}<p className="description">Com base nas suas respostas, este é o retrato do seu momento.</p><div className="diagnosis-highlight"><span>SEU PONTO DE PARTIDA</span><h2>{diagnosis.point}</h2><p>{diagnosis.guidance}</p></div>{summary()}<div className="note"><House size={19}/><p><strong>Você já tem um lugar para começar.</strong><br/>{diagnosis.equipment || 'Sua casa e seu peso corporal.'}</p></div><p className="fine-print">Este resumo organiza suas respostas. Não é uma avaliação clínica nem uma prescrição individual de exercícios.</p></>}
        {step === 16 && <>{title('27 dias. Um compromisso com o seu começo.', 'UMA ESCOLHA SUA')}<p className="description">Não precisa ser perfeito. O convite é reservar um espaço na rotina, respeitar seus limites e seguir um dia de cada vez.</p><div className="commit-art">27<span>DIAS DE INTENÇÃO</span></div><button className={`option commitment ${committed ? 'selected' : ''}`} aria-pressed={committed} onClick={() => setCommitted(value => !value)}><span className="selection-indicator">{committed && <Check size={16}/>}</span><span>Quero me comprometer com essa jornada e adaptar o treino à minha realidade.</span></button><p className="fine-print">Esse compromisso é com você. Não é uma contratação.</p></>}
        {step === 19 && <>{title('Uma estrutura para sair do “por onde começo?”.', 'DENTRO DOS 27 DIAS')}<p className="description">Uma jornada de treino híbrido em casa, com direção e espaço para acompanhar sua experiência.</p><div className="timeline">{[{days:'DIAS 01–07',name:'Começar com consciência',text:'Conhecer os movimentos e organizar sua rotina.'},{days:'DIAS 08–14',name:'Construir a base',text:'Praticar força e resistência com adaptações.'},{days:'DIAS 15–21',name:'Conectar os treinos',text:'Combinar estímulos e observar sua recuperação.'},{days:'DIAS 22–27',name:'Viver o desafio',text:'Experimentar um desafio em casa e registrar seu percurso.'}].map(item => <div key={item.days}><span>{item.days}</span><h2>{item.name}</h2><p>{item.text}</p></div>)}</div><div className="note"><TrendingUp size={21}/><p>Checklists para acompanhar os treinos. No Completo, registro de progresso e percepção de esforço.</p></div><p className="fine-print">Respeite seus limites. Se tiver dores, condições de saúde ou dúvidas sobre a prática, procure orientação de um profissional.</p></>}
        {step === 20 && <>{title('Escolha como quer começar.', 'SUA JORNADA, SUA ESCOLHA')}<p className="description">Duas propostas para organizar seus 27 dias. Escolha a que faz sentido para você.</p><div className="plan-list">{(['basic', 'complete'] as const).map(key => <button key={key} className={`plan-card ${key === 'complete' ? 'featured' : ''} ${plan === key ? 'chosen' : ''}`} aria-pressed={plan === key} aria-label={`Selecionar plano ${plans[key].name}`} onClick={() => setPlan(key)}>{key === 'complete' && <span className="plan-ribbon">A EXPERIÊNCIA COMPLETA <Zap size={13}/></span>}<div className="plan-head"><h2>{plans[key].name}</h2><span className="selection-indicator">{plan === key && <Check size={14}/>}</span></div><div className="plan-price"><small>R$</small> {plans[key].price}<span>valor de teste</span></div><ul>{plans[key].features.map(feature => <li key={feature}><Check size={15}/>{feature}</li>)}</ul></button>)}</div><p className="fine-print">Preços e conteúdos são hipóteses de teste. Esta versão não realiza compra nem cobrança.</p></>}
        {step === 21 && <>{title('Seu próximo começo está desenhado.', 'ESCOLHA CONFIRMADA')}<p className="description">Você escolheu uma direção. Aqui está o resumo da sua jornada.</p>{plan && <div className="diagnosis-highlight confirmation-plan"><span>SUA ESCOLHA</span><div><h2>Plano {plans[plan].name}</h2><strong>R$ {plans[plan].price}</strong></div><p>27 dias de preparação em casa · valor de teste</p><button className="text-button" onClick={() => go(20)}>Alterar plano <ArrowRight size={15}/></button></div>}<h2 className="section-title">{diagnosis.point}</h2>{summary()}<div className="summary-detail"><span>SEU OBJETIVO</span><p>{answers[17]?.[0]}</p><span>SEU OBSTÁCULO A CONSIDERAR</span><p>{answers[18]?.[0]}</p></div><div className="note"><ShieldCheck size={22}/><p><strong>Nenhum pagamento foi realizado.</strong><br/>Esta é uma demonstração. Não há inscrição, acesso a treinos ou cobrança nesta versão.</p></div><button className="edit-button" onClick={() => go(2)}><ArrowLeft size={16}/>Revisar minhas respostas</button></>}
      </section>
      {step < 21 && <div className="action-area"><button className="primary-cta" disabled={!allowed} onClick={() => allowed && go(step + 1)}>{step === 1 ? 'Começar meu diagnóstico' : step === 14 ? 'Ver meu diagnóstico' : step === 20 ? 'Confirmar minha escolha' : step === 16 ? 'Assumir meu compromisso' : 'Continuar'}<ArrowRight size={20}/></button>{step === 1 ? <><p className="cta-note">Seu ponto de partida em poucos minutos.</p><p className="slogan">Do primeiro treino à primeira linha de chegada.</p></> : <p className="cta-note">{step === 20 ? 'Sem pagamento nesta versão.' : 'No seu tempo. Um passo de cada vez.'}</p>}</div>}
    </main>
    <footer className="site-footer"><span>READY 4D © {new Date().getFullYear()}</span><span>PREPARAÇÃO. NÃO PROMESSAS.</span><p>Proposta independente de preparação estilo Hyrox.<br/>Sem vínculo ou parceria oficial com a marca.</p></footer>
  </div>;
}
