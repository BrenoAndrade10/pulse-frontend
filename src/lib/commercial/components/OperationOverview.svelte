<script lang="ts">
	import { onVisible, track } from '../analytics/index.ts';
	import Icon from './Icon.svelte';
	import { reveal } from './motion';
	import '../styles/overview.css';

	type FunnelStage = {
		id: string;
		label: string;
		value: string;
		loss?: string;
		icon: string;
	};

	const kpis = [
		{ value: '5.240', label: 'Leads captados', icon: 'user' },
		{ value: '4.098', label: 'Entraram no grupo', icon: 'user' },
		{ value: '78,2%', label: 'Taxa de entrada', icon: 'check' },
		{ value: '847', label: 'Heat elevado', icon: 'flame' },
		{ value: '326', label: 'Checkout sem compra', icon: 'cart' }
	];

	const funnel: FunnelStage[] = [
		{ id: 'capture', label: 'Captação', value: '5.240', icon: 'target' },
		{
			id: 'group',
			label: 'Entrada no grupo',
			value: '4.098',
			loss: '1.142 fora do grupo',
			icon: 'user'
		},
		{
			id: 'content',
			label: 'Acesso ao conteúdo',
			value: '2.810',
			loss: '1.288 não chegaram ao conteúdo',
			icon: 'click'
		},
		{
			id: 'offer',
			label: 'Visita à oferta',
			value: '1.320',
			loss: '1.490 não visitaram a oferta',
			icon: 'eye'
		},
		{
			id: 'checkout',
			label: 'Checkout iniciado',
			value: '420',
			loss: '900 não iniciaram o checkout',
			icon: 'cart'
		},
		{
			id: 'purchase',
			label: 'Compra identificada',
			value: '94',
			loss: '326 sem compra identificada',
			icon: 'check'
		}
	];

	const sources = [
		{ id: 'meta', label: 'Meta Ads', leads: '3.200', heat: '384', rate: '12%', width: 43 },
		{
			id: 'organic',
			label: 'Instagram orgânico',
			leads: '1.280',
			heat: '358',
			rate: '28%',
			width: 100
		},
		{ id: 'other', label: 'Outras origens', leads: '760', heat: '105', rate: '13,8%', width: 49 }
	];

	const opportunities = [
		{
			id: 'engagement',
			kind: 'Engajamento',
			icon: 'flame',
			value: '847 leads',
			title: 'Heat elevado',
			text: 'Sinais de comportamento indicam um segmento que merece atenção prioritária.',
			decision: 'Explorar comportamento'
		},
		{
			id: 'operation',
			kind: 'Operacional',
			icon: 'user',
			value: '1.142 leads',
			title: 'Ainda não entraram no grupo',
			text: 'A diferença entre captação e entrada sugere um ponto para investigar na jornada.',
			decision: 'Identificar origens'
		},
		{
			id: 'commercial',
			kind: 'Comercial',
			icon: 'cart',
			value: '326 leads',
			title: 'Checkout sem compra identificada',
			text: 'Um segmento para analisar antes de decidir entre acompanhamento ou recuperação.',
			decision: 'Criar automação'
		}
	];

	const historicalLaunches = [
		{ id: 'l01', label: 'Lançamento 01', short: 'L01', revenue: 'R$ 180 mil', height: 28 },
		{ id: 'l02', label: 'Lançamento 02', short: 'L02', revenue: 'R$ 245 mil', height: 38 },
		{ id: 'l03', label: 'Lançamento 03', short: 'L03', revenue: 'R$ 310 mil', height: 48 },
		{ id: 'l04', label: 'Lançamento 04', short: 'L04', revenue: 'R$ 420 mil', height: 66 },
		{ id: 'l05', label: 'Lançamento 05', short: 'L05', revenue: 'R$ 640 mil', height: 100 }
	];

	const historicalMetrics = [
		{
			label: 'CPL',
			previous: 'R$ 5,20',
			current: 'R$ 4,00',
			delta: '−23,1%',
			note: 'menor custo por lead'
		},
		{
			label: 'Entrada no grupo',
			previous: '72%',
			current: '79%',
			delta: '+7 p.p.',
			note: 'mais leads avançaram'
		},
		{
			label: 'Heat elevado',
			previous: '12%',
			current: '17,1%',
			delta: '+5,1 p.p.',
			note: 'maior proporção de engajamento'
		},
		{
			label: 'Conversão em compradores',
			previous: '1,8%',
			current: '3,2%',
			delta: '+1,4 p.p.',
			note: 'dado dependente das fontes'
		},
		{
			label: 'Faturamento',
			previous: 'R$ 420 mil',
			current: 'R$ 640 mil',
			delta: '+52,4%',
			note: 'cenário fictício, sem causalidade'
		}
	];

	const recurringLeads = [
		{
			name: 'Mariana Costa',
			history: '3 lançamentos · conteúdos em 2 edições',
			signal: 'Visitou a oferta atual',
			heat: '86'
		},
		{
			name: 'Lucas Almeida',
			history: '2 lançamentos · checkout em 1 edição',
			signal: 'Voltou aos conteúdos atuais',
			heat: '74'
		},
		{
			name: 'Camila Santos',
			history: '4 lançamentos · conteúdos em várias edições',
			signal: 'Acessou a oferta atual',
			heat: '81'
		}
	];

	let selectedStage = $state('checkout');
	let selectedSource = $state('organic');
	let selectedOpportunity = $state('engagement');
	let selectedHistorical = $state('l05');
	let recurringOpen = $state(false);
	const activeStage = $derived(funnel.find((stage) => stage.id === selectedStage) ?? funnel[0]);
	const activeSource = $derived(
		sources.find((source) => source.id === selectedSource) ?? sources[1]
	);

	const explore = (detail: string, featureId: 'tracking' | 'behavioral_automations' = 'tracking') =>
		track('FeatureExplore', {
			featureId,
			scenario: featureId === 'behavioral_automations' ? 'behavioral_automations' : 'lead_journey',
			detail
		});

	const chooseStage = (id: string) => {
		selectedStage = id;
		explore(`launch_funnel_${id}`);
	};

	const chooseSource = (id: string) => {
		selectedSource = id;
		explore(`acquisition_source_${id}`);
	};

	const chooseOpportunity = (id: string, automation = false) => {
		selectedOpportunity = id;
		explore(`opportunity_${id}`, automation ? 'behavioral_automations' : 'tracking');
	};

	const chooseHistorical = (id: string) => {
		selectedHistorical = id;
		explore(`historical_launch_select_${id}`);
	};

	const toggleRecurring = () => {
		recurringOpen = !recurringOpen;
		if (recurringOpen) explore('recurring_leads_explore');
	};
</script>

<section
	class="cl-sec cl-a-overview"
	id="visao-operacao"
	tabindex="-1"
	aria-labelledby="cl-overview-title"
	use:onVisible={{
		event: 'FeatureView',
		props: { featureId: 'tracking', detail: 'operation_overview' },
		ratio: 0.35,
		once: true
	}}
>
	<div class="cl-wrap">
		<header class="cl-overview-head" use:reveal>
			<p class="cl-eyebrow">VISÃO DA OPERAÇÃO</p>
			<h2 id="cl-overview-title">Enxergue o que acontece entre a captação e a venda.</h2>
			<p class="cl-sub">
				Descubra quais origens trazem os leads mais engajados, em quais etapas sua operação perde
				oportunidades e quais pessoas precisam da sua atenção.
			</p>
			<p class="cl-overview-bridge">
				Transforme essas informações em decisões estratégicas e ações automatizadas.
			</p>
		</header>

		<div class="cl-overview-shell" use:reveal={{ delay: 80 }}>
			<div class="cl-overview-bar">
				<div>
					<strong>Método Elite</strong>
					<span>Coorte fictícia · lançamento conceitual</span>
				</div>
				<em class="cl-tag">Dados fictícios</em>
			</div>

			<div class="cl-overview-kpis">
				{#each kpis as kpi (kpi.label)}
					<div class="cl-overview-kpi">
						<span class="cl-overview-kpi-icon"><Icon name={kpi.icon} size={15} /></span>
						<strong>{kpi.value}</strong>
						<span>{kpi.label}</span>
					</div>
				{/each}
			</div>

			<div class="cl-overview-main">
				<div class="cl-overview-funnel">
					<div class="cl-overview-title-row">
						<div>
							<p class="cl-overview-kicker">JORNADA DA COORTE</p>
							<h3>Onde a operação perde força?</h3>
						</div>
						<span>Uma mesma coorte, do primeiro contato à compra identificada.</span>
					</div>
					<ol class="cl-overview-funnel-list">
						{#each funnel as stage, index (stage.id)}
							<li class:is-selected={selectedStage === stage.id}>
								<button
									type="button"
									onclick={() => chooseStage(stage.id)}
									aria-pressed={selectedStage === stage.id}
								>
									<span class="cl-overview-stage-icon"><Icon name={stage.icon} size={15} /></span>
									<span class="cl-overview-stage-copy">
										<b>{stage.label}</b>
										<span class="cl-overview-stage-bar"
											><i style="width:{Math.max(18, 100 - index * 14)}%"></i></span
										>
									</span>
									<strong>{stage.value}</strong>
								</button>
								{#if stage.loss}<small>{stage.loss}</small>{/if}
							</li>
						{/each}
					</ol>
					<p class="cl-overview-insight" aria-live="polite">
						<Icon name="spark" size={15} /><span
							><b>{activeStage.label}:</b>
							{activeStage.loss ?? 'ponto de partida para acompanhar a operação.'}</span
						>
					</p>
				</div>

				<div class="cl-overview-acquisition">
					<div class="cl-overview-title-row">
						<div>
							<p class="cl-overview-kicker">INTELIGÊNCIA DE AQUISIÇÃO</p>
							<h3>Volume não é a mesma coisa que qualidade.</h3>
						</div>
					</div>
					<p class="cl-overview-note">
						Heat elevado na mesma coorte, sem inferir rentabilidade ou vendas.
					</p>
					<div class="cl-overview-sources">
						{#each sources as source (source.id)}
							<button
								type="button"
								class:is-selected={selectedSource === source.id}
								onclick={() => chooseSource(source.id)}
								aria-pressed={selectedSource === source.id}
							>
								<span class="cl-overview-source-head"
									><b>{source.label}</b><strong>{source.rate}</strong></span
								>
								<span class="cl-overview-source-bar"><i style="width:{source.width}%"></i></span>
								<span class="cl-overview-source-meta"
									>{source.leads} leads · {source.heat} com Heat elevado</span
								>
							</button>
						{/each}
					</div>
					<p class="cl-overview-source-insight" aria-live="polite">
						<b>{activeSource.label}:</b>
						{activeSource.rate} dos leads chegaram a Heat elevado neste exemplo.
					</p>
				</div>
			</div>

			<div class="cl-overview-opportunities">
				<div class="cl-overview-title-row">
					<div>
						<p class="cl-overview-kicker">CENTRAL DE OPORTUNIDADES</p>
						<h3>Dados que ajudam a decidir o próximo movimento.</h3>
					</div>
					<span>Os segmentos podem se sobrepor. Não representam oportunidades únicas somadas.</span>
				</div>
				<div class="cl-overview-opportunity-grid">
					{#each opportunities as opportunity (opportunity.id)}
						<article class:is-selected={selectedOpportunity === opportunity.id}>
							<div class="cl-overview-opportunity-top">
								<span class="cl-overview-opportunity-icon"
									><Icon name={opportunity.icon} size={15} /></span
								>
								<span>{opportunity.kind}</span>
							</div>
							<strong>{opportunity.value}</strong>
							<h4>{opportunity.title}</h4>
							<p>{opportunity.text}</p>
							<button
								type="button"
								onclick={() => chooseOpportunity(opportunity.id, opportunity.id === 'commercial')}
							>
								{opportunity.decision}<Icon name="arrow" size={14} />
							</button>
						</article>
					{/each}
				</div>
			</div>

			<div class="cl-overview-history">
				<div class="cl-overview-history-head">
					<div>
						<p class="cl-overview-kicker">INTELIGÊNCIA HISTÓRICA</p>
						<h3>Cada lançamento deve tornar o próximo mais inteligente.</h3>
						<p>
							Compare seus lançamentos, entenda onde sua operação evoluiu e descubra quais
							estratégias, origens e comportamentos merecem sua atenção nos próximos ciclos de
							venda.
						</p>
					</div>
					<em class="cl-tag">Prévia conceitual · Funcionalidade planejada</em>
				</div>

				<div class="cl-overview-history-top">
					<div class="cl-overview-history-chart">
						<div class="cl-overview-history-chart-head">
							<div>
								<strong>Método Elite</strong>
								<span>Faturamento por edição · dados fictícios</span>
							</div>
							<span>Selecione uma edição para explorar</span>
						</div>
						<div
							class="cl-overview-history-bars"
							role="group"
							aria-label="Comparar edições do Método Elite"
						>
							{#each historicalLaunches as launch (launch.id)}
								<button
									type="button"
									class:is-selected={selectedHistorical === launch.id}
									class:is-compare={launch.id === 'l04' || launch.id === 'l05'}
									aria-pressed={selectedHistorical === launch.id}
									onclick={() => chooseHistorical(launch.id)}
								>
									<span class="cl-overview-history-value">{launch.revenue}</span>
									<i style="height:{launch.height}%"></i>
									<b>{launch.short}</b>
								</button>
							{/each}
						</div>
						<p class="cl-overview-history-selection" aria-live="polite">
							{#if selectedHistorical === 'l05'}
								<strong>Lançamento 04 → Lançamento 05:</strong> compare a evolução em contexto, sem atribuir
								causalidade à plataforma.
							{:else}
								<strong
									>{historicalLaunches.find((launch) => launch.id === selectedHistorical)?.label} selecionado.</strong
								>
								A comparação em destaque usa as edições 04 e 05.
							{/if}
						</p>
					</div>

					<div class="cl-overview-recurring">
						<p class="cl-overview-kicker">OPORTUNIDADES RECORRENTES</p>
						<h4>Oportunidades que atravessam lançamentos.</h4>
						<strong>620 leads</strong>
						<p>
							Participaram de lançamentos anteriores, ainda não possuem compra identificada e
							voltaram a demonstrar interesse na oferta atual.
						</p>
						<button
							type="button"
							aria-expanded={recurringOpen}
							aria-controls="cl-recurring-leads"
							onclick={toggleRecurring}
						>
							{recurringOpen ? 'Ocultar segmento' : 'Explorar segmento'}<Icon
								name="arrow"
								size={14}
							/>
						</button>
					</div>
				</div>

				<div class="cl-overview-history-compare">
					<div class="cl-overview-history-compare-head">
						<div>
							<p class="cl-overview-kicker">COMPARAÇÃO EM DESTAQUE</p>
							<h4>Lançamento 04 <span>vs.</span> Lançamento 05</h4>
						</div>
						<p>
							Mesmo produto e condições comerciais semelhantes. Os dados não explicam sozinhos o
							resultado.
						</p>
					</div>
					<div class="cl-overview-history-context">
						Contexto: investimento em tráfego de <b>R$ 121.420</b> para <b>R$ 80.000</b>; leads
						captados de <b>23.350</b> para <b>20.000</b>.
					</div>
					<div class="cl-overview-history-metrics">
						{#each historicalMetrics as metric (metric.label)}
							<div>
								<span>{metric.label}</span>
								<div><b>{metric.previous}</b><i>→</i><strong>{metric.current}</strong></div>
								<em>{metric.delta}</em>
								<small>{metric.note}</small>
							</div>
						{/each}
					</div>
				</div>

				{#if recurringOpen}
					<div class="cl-overview-recurring-list" id="cl-recurring-leads" aria-live="polite">
						{#each recurringLeads as lead (lead.name)}
							<article>
								<div><strong>{lead.name}</strong><span>Heat atual <b>{lead.heat}</b></span></div>
								<small>{lead.history}</small>
								<p>{lead.signal}</p>
							</article>
						{/each}
					</div>
				{/if}

				<details class="cl-overview-learning">
					<summary>Explorar outros aprendizados históricos</summary>
					<ul>
						<li>Quais conteúdos foram mais acessados por compradores?</li>
						<li>Quais origens apresentaram maior engajamento?</li>
						<li>Em quais etapas a jornada teve maior abandono?</li>
						<li>Como esses indicadores evoluíram entre lançamentos?</li>
					</ul>
				</details>
			</div>
		</div>

		<p class="cl-overview-footnote">
			Prévia conceitual com dados fictícios. As leituras dependem das fontes e integrações
			disponíveis.
		</p>
	</div>
</section>
