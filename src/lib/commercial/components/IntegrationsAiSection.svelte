<script lang="ts">
	import '../styles/future.css';
	import { onVisible, section, track } from '../analytics/index.ts';
	import Icon from './Icon.svelte';
	import { reveal } from './motion';

	type Question = {
		id: string;
		label: string;
		answer: string;
		priority: 'Alta' | 'Média' | 'Baixa';
		evidence: string;
		why: string;
		recommendation: string;
		when: string;
		monitor: string;
		cta: string;
		metrics: { label: string; value: string; detail: string }[];
		sources: string[];
	};

	const integrations = ['Hotmart', 'Kiwify', 'Meta Ads', 'Telegram', 'Webinar', 'Outras conexões'];
	const contextSources = [
		{ icon: 'chart', label: 'Tracking e aquisição' },
		{ icon: 'repeat', label: 'Histórico de lançamentos' },
		{ icon: 'target', label: 'Jornada e oportunidades' },
		{ icon: 'flame', label: 'Pulse Heat' },
		{ icon: 'chat', label: 'Comunicação e eventos' }
	];

	const questions: Question[] = [
		{
			id: 'acquisition',
			label: 'Quais campanhas trazem meus melhores leads?',
			answer:
				'Analisei o comportamento após a captação. A campanha B tem CPL maior, mas seus leads entram mais no grupo e demonstram mais engajamento ao longo da jornada.',
			priority: 'Alta',
			evidence:
				'A campanha B tem CPL de R$ 4,00 contra R$ 2,00 da A, mas entrada no grupo de 81% contra 42%, Heat elevado de 32% contra 8% e custo por lead com Heat de R$ 12,50 contra R$ 25,00.',
			why: 'O CPL isolado favorece a campanha A, mas o custo por lead engajado mostra uma aquisição mais eficiente na B.',
			recommendation:
				'Não aumente o investimento olhando apenas para o CPL. Investigue criativos, públicos e parâmetros UTM da campanha B e faça um teste controlado de redistribuição, sem assumir causalidade.',
			when: 'Antes de ampliar a verba da próxima etapa de captação.',
			monitor:
				'Custo por lead engajado, avanço na jornada e custo por aquisição quando a conversão estiver identificada.',
			cta: 'Analisar campanhas e criativos',
			metrics: [
				{ label: 'CPL', value: 'R$ 2,00 → R$ 4,00', detail: 'Campanha A · B' },
				{ label: 'Entrada no grupo', value: '42% → 81%', detail: 'Campanha A · B' },
				{ label: 'Heat elevado', value: '8% → 32%', detail: 'Campanha A · B' },
				{ label: 'Custo por Heat', value: 'R$ 25,00 → R$ 12,50', detail: '50% menor na B' }
			],
			sources: ['Origem', 'Campanha', 'Pulse Heat', 'Jornada']
		},
		{
			id: 'launches',
			label: 'O que mudou em relação ao último lançamento?',
			answer:
				'O lançamento atual captou menos leads, mas apresentou sinais de aquisição mais qualificada e maior avanço na jornada. Essa leitura combina indicadores, não apenas o faturamento.',
			priority: 'Média',
			evidence:
				'A edição 05 captou 20.000 leads contra 23.350 na edição 04, mas o CPL caiu de R$ 5,20 para R$ 4,00, a entrada no grupo subiu de 72% para 79% e o Heat elevado de 12% para 17,1%.',
			why: 'A melhora ocorreu com menor volume de aquisição; isso merece investigação antes de repetir a estratégia em outro contexto.',
			recommendation:
				'Investigue quais campanhas, conteúdos e etapas estiveram associados à evolução. Use esses aprendizados para estruturar a próxima aquisição e relacionamento, sem atribuir o resultado à Pulse.',
			when: 'No planejamento do próximo lançamento, comparando períodos equivalentes da jornada.',
			monitor: 'CPL, entrada no grupo, Heat elevado, conversão e gargalos por etapa.',
			cta: 'Explorar aprendizados do lançamento',
			metrics: [
				{ label: 'CPL', value: 'R$ 5,20 → R$ 4,00', detail: '−23,1%' },
				{ label: 'Entrada no grupo', value: '72% → 79%', detail: '+7 p.p.' },
				{ label: 'Heat elevado', value: '12% → 17,1%', detail: '+5,1 p.p.' },
				{ label: 'Conversão', value: '1,8% → 3,2%', detail: '+1,4 p.p.' },
				{ label: 'Faturamento', value: 'R$ 420 mil → R$ 640 mil', detail: '+52,4%' }
			],
			sources: ['Edições 04 e 05', 'Aquisição', 'Heat', 'Conversão']
		},
		{
			id: 'commercial',
			label: 'Onde estou deixando oportunidades passarem?',
			answer:
				'Identifiquei segmentos que merecem atenção antes do encerramento do carrinho. Eles podem se sobrepor e não representam um total único de oportunidades.',
			priority: 'Alta',
			evidence:
				'326 leads iniciaram o checkout sem compra identificada e 847 apresentam Heat elevado; dentro do segmento de checkout, 118 têm Heat elevado neste cenário fictício.',
			why: 'São leads próximos de uma decisão comercial, mas Heat elevado não garante compra e a ausência de identificação pode depender da cobertura da integração.',
			recommendation:
				'Priorize os 118 leads com checkout e Heat elevado antes do fechamento do carrinho. Prepare uma abordagem para investigar objeções e facilitar a conclusão, sem enviar nada automaticamente.',
			when: 'Antes do fechamento do carrinho, respeitando consentimento, permissões e janela de atribuição.',
			monitor:
				'Taxa de recuperação do segmento e comparação com grupos de checkout sem Heat elevado.',
			cta: 'Preparar estratégia de recuperação',
			metrics: [
				{ label: 'Heat sem compra', value: '847 leads', detail: 'Explorar comportamento' },
				{ label: 'Checkout sem compra', value: '326 leads', detail: 'Analisar recuperação' },
				{ label: 'Fora do grupo', value: '1.142 leads', detail: 'Investigar gargalo' }
			],
			sources: ['Oportunidades', 'Pulse Heat', 'Checkout', 'Jornada']
		},
		{
			id: 'historical',
			label: 'O que posso aprender com os últimos cinco lançamentos?',
			answer:
				'O histórico permite investigar padrões entre edições, como gargalos recorrentes, origens mais engajadas e leads que voltam a demonstrar interesse depois de um lançamento.',
			priority: 'Alta',
			evidence:
				'620 leads participaram de lançamentos anteriores, ainda não possuem compra identificada e voltaram a demonstrar interesse na oferta atual.',
			why: 'É um público que a operação já pagou para conquistar e que pode passar despercebido quando cada lançamento é analisado isoladamente.',
			recommendation:
				'Priorize a análise desse segmento antes de concentrar todos os esforços em novos leads. Identifique conteúdos consumidos, ofertas acessadas e sinais recentes para preparar uma estratégia diferente da usada com recém-captados.',
			when: 'Durante o planejamento e a abertura da oferta atual, antes de definir a próxima régua de relacionamento.',
			monitor:
				'Retorno à oferta, Heat atual, avanço na jornada e diferença de comportamento entre compradores e não compradores.',
			cta: 'Preparar estratégia para leads recorrentes',
			metrics: [
				{ label: 'Edições comparadas', value: '5', detail: 'Método Elite' },
				{ label: 'Leads recorrentes', value: '620', detail: 'Sem compra identificada' },
				{ label: 'Heat atual', value: '74–86', detail: 'Exemplos fictícios' }
			],
			sources: ['Histórico', 'Leads recorrentes', 'Heat', 'Comportamento']
		},
		{
			id: 'execution',
			label: 'Como posso agir sobre essas oportunidades?',
			answer:
				'Identifiquei um segmento com elevado engajamento que iniciou o checkout, mas ainda não possui compra identificada. A ação precisa considerar histórico, canais e permissões.',
			priority: 'Média',
			evidence:
				'O segmento reúne 326 leads de checkout sem compra e sinais combinados de Heat e jornada; nenhuma ação foi executada nesta prévia.',
			why: 'A oportunidade exige contexto, aprovação e permissões. Automatizar sem revisar o histórico pode gerar uma comunicação inadequada.',
			recommendation:
				'Prepare uma automação de recuperação personalizada para revisão do gestor, considerando canais disponíveis, histórico de comunicação e elegibilidade de cada lead.',
			when: 'Depois de revisar o segmento e antes de ativar qualquer comunicação de recuperação.',
			monitor:
				'Taxa de resposta, recuperação identificada e encerramento correto da sequência após a compra.',
			cta: 'Preparar automação para revisão',
			metrics: [
				{ label: 'Segmento', value: '326 leads', detail: 'Checkout sem compra' },
				{ label: 'Contexto', value: 'Heat + jornada', detail: 'Sinais combinados' },
				{ label: 'Próximo passo', value: 'Revisar', detail: 'Nenhuma ação executada' }
			],
			sources: ['Segmentação', 'Histórico', 'Permissões', 'Automações']
		}
	];

	const proactiveInsights = [
		{
			observed: 'CPL baixo, Heat baixo',
			attention: 'A aquisição barata não está avançando como as demais.',
			action: 'Comparar custo por Heat',
			priority: 'Média',
			icon: 'chart'
		},
		{
			observed: 'Taxa de entrada caiu',
			attention: 'A perda entre confirmação e grupo merece revisão antes de captar mais.',
			action: 'Revisar confirmação → grupo',
			priority: 'Alta',
			icon: 'target'
		},
		{
			observed: 'Leads antigos voltaram',
			attention: 'Existe interesse atravessando ciclos de venda.',
			action: 'Preparar segmento recorrente',
			priority: 'Alta',
			icon: 'repeat'
		}
	];

	let activeId = $state('acquisition');
	let aiInterest = $state(false);
	let actionNotice = $state('');
	const active = $derived(questions.find((question) => question.id === activeId) ?? questions[0]);

	const chooseQuestion = (id: string) => {
		activeId = id;
		track('FeatureExplore', {
			featureId: 'ai',
			scenario: 'lead_journey',
			detail: `ai_${id}`
		});
	};

	const registerInterest = () => {
		if (aiInterest) return;
		aiInterest = true;
		track('FeatureInterest', {
			featureId: 'ai',
			action: 'interest',
			componentId: 'pulse_ai_interest',
			interactionOrigin: 'pulse_ai'
		});
	};

	const prepareAction = () => {
		actionNotice = `Prévia preparada: ${active.cta}. Nenhuma ação foi executada.`;
		track('FeatureExplore', {
			featureId: 'ai',
			scenario: 'lead_journey',
			detail: `ai_action_${active.id}`
		});
	};
</script>

<section
	class="cl-sec cl-a-future"
	id="integracoes-ia"
	tabindex="-1"
	aria-labelledby="cl-future-title"
	use:section={{ id: 'integrations_ai', featureId: 'integrations' }}
>
	<div class="cl-wrap">
		<header class="cl-head" use:reveal>
			<p class="cl-eyebrow">PULSE AI — EM BREVE</p>
			<h2 id="cl-future-title">Uma inteligência artificial que entende o seu negócio.</h2>
			<p class="cl-sub">
				Imagine ter uma analista estratégica que conhece o histórico dos seus lançamentos, entende o
				comportamento dos seus leads e ajuda você a descobrir oportunidades que poderiam passar
				despercebidas.
			</p>
			<p class="cl-future-intro">
				Da aquisição à conversão, a Pulse AI será projetada para transformar os dados da sua
				operação em análises, recomendações e decisões mais inteligentes.
			</p>
		</header>

		<div class="cl-future-grid">
			<div class="cl-future-col">
				<p class="cl-card-title">
					<Icon name="database" size={18} />Contexto autorizado da operação
					<em class="cl-tag cl-tag-plan">Prévia conceitual</em>
				</p>
				<div class="cl-future-context">
					<p>
						A inteligência futura poderá cruzar informações disponíveis e autorizadas, sem assumir
						que todas as integrações estão ativas.
					</p>
					<details class="cl-future-context-details">
						<summary>Ver contexto que alimenta a análise</summary>
						<ul class="cl-future-sources">
							{#each contextSources as item (item.label)}
								<li><Icon name={item.icon} size={14} />{item.label}</li>
							{/each}
						</ul>
					</details>
					<div class="cl-future-flow" aria-label="Fluxo conceitual da Pulse AI">
						<span>Dados e histórico</span><Icon name="arrow" size={14} /><strong>Pulse AI</strong
						><Icon name="arrow" size={14} /><span>Análise e recomendação</span>
					</div>
				</div>
				<details class="cl-future-integrations">
					<summary>
						<span class="cl-card-title cl-future-integrations-title">
							<Icon name="plug" size={18} />Integrações planejadas
							<em class="cl-tag cl-tag-plan">Sem disponibilidade confirmada</em>
						</span>
					</summary>
					<ul class="cl-future-chips">
						{#each integrations as item (item)}
							<li>{item}</li>
						{/each}
					</ul>
				</details>
			</div>

			<div
				class="cl-future-col"
				use:onVisible={{ event: 'FeatureView', props: { featureId: 'ai' }, ratio: 0.5, once: true }}
			>
				<p class="cl-card-title">
					<Icon name="spark" size={18} />Pulse AI
					<em class="cl-tag cl-tag-plan">EM BREVE</em>
				</p>
				<div class="cl-ai-demo">
					<div class="cl-ai-demo-head">
						<div>
							<span class="cl-ai-avatar"><Icon name="spark" size={15} /></span><span
								><b>Pulse AI</b><small>Método Elite · contexto fictício</small></span
							>
						</div>
						<em class="cl-tag">EM BREVE</em>
					</div>
					<div
						class="cl-ai-questions"
						role="tablist"
						aria-label="Perguntas sugeridas para a Pulse AI"
					>
						{#each questions as question (question.id)}
							<button
								type="button"
								role="tab"
								aria-selected={activeId === question.id}
								class:is-active={activeId === question.id}
								onclick={() => chooseQuestion(question.id)}>{question.label}</button
							>
						{/each}
					</div>
					<div class="cl-ai-answer" aria-live="polite">
						<p class="cl-ai-question">{active.label}</p>
						<p class="cl-ai-answer-copy">{active.answer}</p>
						<div class="cl-ai-metrics">
							{#each active.metrics as metric (metric.label)}
								<div>
									<span>{metric.label}</span><b>{metric.value}</b><small>{metric.detail}</small>
								</div>
							{/each}
						</div>
						<div class="cl-ai-priority">
							<span>Prioridade {active.priority}</span>
							<p><b>O que os dados mostram</b>{active.evidence}</p>
						</div>
						<div class="cl-ai-insight">
							<span><Icon name="spark" size={15} /></span>
							<p><b>Por que merece atenção</b>{active.why}</p>
						</div>
						<div class="cl-ai-recommendation">
							<span><Icon name="target" size={15} /></span>
							<p><b>Próxima ação recomendada</b>{active.recommendation}</p>
						</div>
						<div class="cl-ai-action-meta">
							<p><b>Quando agir</b>{active.when}</p>
							<p><b>Acompanhar</b>{active.monitor}</p>
						</div>
						<button type="button" class="cl-ai-action" onclick={prepareAction}>
							<Icon name="arrow" size={14} />{active.cta}
						</button>
						{#if actionNotice && actionNotice.startsWith('Prévia preparada: ')}
							<p class="cl-ai-action-notice" role="status">{actionNotice}</p>
						{/if}
						<details class="cl-ai-sources-details">
							<summary>Ver fontes conceituais da análise</summary>
							<div class="cl-ai-sources">
								{#each active.sources as source (source)}<em>{source}</em>{/each}
							</div>
						</details>
					</div>
				</div>
				<div class="cl-ai-proactive">
					<div class="cl-ai-proactive-head">
						<div>
							<p class="cl-overline">INSIGHTS DA SUA OPERAÇÃO</p>
							<h3>Fatos observados para investigar.</h3>
						</div>
						<em class="cl-tag">Exemplos fictícios</em>
					</div>
					<div class="cl-ai-proactive-grid">
						{#each proactiveInsights as insight (insight.observed)}
							<article>
								<span><Icon name={insight.icon} size={14} /></span><b>{insight.observed}</b>
								<em>Prioridade {insight.priority}</em>
								<p>{insight.attention}</p>
								<small>{insight.action}</small>
							</article>
						{/each}
					</div>
				</div>
				<button
					type="button"
					class="cl-ai-interest"
					class:is-registered={aiInterest}
					onclick={registerInterest}
					disabled={aiInterest}
				>
					<Icon name={aiInterest ? 'check' : 'spark'} size={15} />{aiInterest
						? 'Interesse registrado'
						: 'Tenho interesse na Pulse AI'}
				</button>
			</div>
		</div>

		<p class="cl-future-note">
			<strong>Prévia conceitual. Dados e respostas simulados. Funcionalidade planejada.</strong> A Pulse
			AI não está disponível atualmente, não possui data de lançamento ou inclusão garantida no plano
			de R$ 299. Integrações, permissões, privacidade e disponibilidade dos dados serão consideradas antes
			de qualquer uso real.
		</p>
		<p class="cl-future-sign">
			Seus dados. Seu histórico. Sua estratégia. Uma nova camada de inteligência.
		</p>
	</div>
</section>
