<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { Tween } from 'svelte/motion';
	import { section, track } from '../analytics/index.ts';
	import '../styles/action.css';
	import {
		ACTION_NOTE_FULL,
		ACTION_NOTE_SHORT,
		ACTION_STEPS,
		CAPTURE,
		CHECKOUT_FLOW,
		EMAIL_FLOW,
		HEAT_STAGES,
		IG_DM,
		IG_POST,
		JOURNEY_NODES,
		WA_RECOVERY,
		WA_VARIABLES
	} from './action-data';
	import Icon from './Icon.svelte';
	import { prefersReducedMotion, reveal } from './motion';
	import { anchorClick } from './nav';

	const steps = ACTION_STEPS;
	const TOTAL = steps.length;
	const STEP_MS = 5200;
	const DEMO = 'multichannel_journey';

	let index = $state(0);
	let playing = $state(false);
	let runs = $state(0);
	let heatAt = $state(0);
	let tabs = $state<HTMLButtonElement[]>([]);
	let timer: ReturnType<typeof setTimeout> | undefined;
	let heatTimers: ReturnType<typeof setTimeout>[] = [];
	let maxStep = 0;
	let completed = false;
	let startedAt = 0;
	let runId = 0;
	let runCounter = 0;

	const current = $derived(steps[index]);
	const atEnd = $derived(index === TOTAL - 1);
	const progress = $derived(((index + 0.5) / TOTAL) * 100);
	const gauge = new Tween(HEAT_STAGES[0].score, { duration: prefersReducedMotion() ? 0 : 650 });
	const shown = $derived(Math.round(gauge.current));
	const heatClass = $derived(shown >= 70 ? 'is-hot' : shown >= 40 ? 'is-warm' : 'is-cold');
	const heatLabel = $derived(
		shown >= 70 ? 'Alto interesse' : shown >= 40 ? 'Engajando' : 'Conhecendo'
	);

	$effect(() => {
		gauge.target = HEAT_STAGES[heatAt].score;
	});

	$effect(() => {
		heatTimers.forEach(clearTimeout);
		heatTimers = [];
		if (index !== 2) {
			heatAt = 0;
			return;
		}
		if (prefersReducedMotion()) {
			heatAt = HEAT_STAGES.length - 1;
			return;
		}
		heatAt = 0;
		HEAT_STAGES.slice(1).forEach((_, at) => {
			heatTimers.push(setTimeout(() => (heatAt = at + 1), 800 * (at + 1)));
		});
	});

	const clear = () => {
		clearTimeout(timer);
		timer = undefined;
	};

	const begin = (source: string) => {
		runCounter += 1;
		runId = runCounter;
		startedAt = Date.now();
		maxStep = 1;
		completed = false;
		track(runs > 0 ? 'DemoReplay' : 'DemoPlay', {
			demoType: DEMO,
			scenario: DEMO,
			ctaSource: source,
			totalSteps: TOTAL,
			value: runId
		});
		runs += 1;
	};

	const reached = (at: number) => {
		const step = at + 1;
		if (step > maxStep) {
			maxStep = step;
			track('DemoProgress', {
				demoType: DEMO,
				scenario: DEMO,
				step,
				maxStep: step,
				totalSteps: TOTAL,
				value: runId
			});
		}
		if (at === TOTAL - 1 && !completed && maxStep === TOTAL) {
			completed = true;
			track('DemoCompleted', {
				demoType: DEMO,
				scenario: DEMO,
				durationMs: Date.now() - startedAt,
				maxStep: TOTAL,
				totalSteps: TOTAL,
				value: runId
			});
		}
	};

	const explore = (at: number) =>
		track('FeatureExplore', {
			featureId: 'lead_journey',
			scenario: DEMO,
			detail: `step_${at + 1}_${steps[at].id}`
		});

	const schedule = () => {
		clear();
		if (!playing) return;
		timer = setTimeout(() => {
			if (index >= TOTAL - 1) {
				playing = false;
				return;
			}
			index += 1;
			reached(index);
			if (index >= TOTAL - 1) playing = false;
			else schedule();
		}, STEP_MS);
	};

	const play = () => {
		if (playing) {
			playing = false;
			clear();
			return;
		}
		if (atEnd) {
			index = 0;
			begin('action_play');
		} else if (runId === 0) {
			begin('action_play');
		}
		playing = true;
		schedule();
	};

	const select = (at: number, source: string) => {
		if (at < 0 || at >= TOTAL) return;
		playing = false;
		clear();
		if (at === index) return;
		if (runId === 0) begin(source);
		index = at;
		if (at + 1 <= maxStep + 1) reached(at);
		explore(at);
	};

	const next = () => select(index + 1, 'action_next');
	const prev = () => select(index - 1, 'action_prev');

	const onKey = async (event: KeyboardEvent) => {
		let at = index;
		if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
			at = Math.min(index + 1, TOTAL - 1);
		else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') at = Math.max(index - 1, 0);
		else if (event.key === 'Home') at = 0;
		else if (event.key === 'End') at = TOTAL - 1;
		else return;
		event.preventDefault();
		select(at, 'action_tab');
		await tick();
		tabs[at]?.focus();
	};

	const cta = (event: MouseEvent) => {
		track('PricingClick', { ctaSource: 'action_cta' });
		anchorClick(event, 'planos');
	};

	onMount(() => () => {
		clear();
		heatTimers.forEach(clearTimeout);
	});

	const playLabel = $derived(playing ? 'Pausar' : atEnd ? 'Repetir' : 'Reproduzir');
</script>

<section
	class="cl-sec cl-a-action"
	id="pulse-em-acao"
	tabindex="-1"
	aria-labelledby="cl-ac-title"
	use:section={{ id: 'action', featureId: 'lead_journey' }}
>
	<div class="cl-wrap">
		<header class="cl-ac-head" use:reveal>
			<p class="cl-eyebrow">PULSE EM AÇÃO</p>
			<h2 id="cl-ac-title">
				Você já investe para conquistar seus leads. Quantas oportunidades passam despercebidas
				depois que eles entram na sua operação?
			</h2>
			<p class="cl-sub">
				A Pulse conecta os dados, o comportamento e a comunicação dos seus leads para ajudar sua
				operação a identificar oportunidades e agir no momento certo.
			</p>
		</header>

		<div class="cl-ac-map" aria-label="Resumo da jornada conectada">
			{#each JOURNEY_NODES as node, at}
				<div class="cl-ac-map-node" class:is-active={node.step === index}>
					<span class="cl-ac-map-dot"><Icon name={node.icon} size={14} /></span>
					<span>{node.label}</span>
				</div>
				{#if at < 5}<span class="cl-ac-map-arrow" aria-hidden="true">→</span>{/if}
			{/each}
		</div>

		<div class="cl-ac-stage cl-ac-k-{current.kind}" use:reveal={{ delay: 80 }}>
			<div class="cl-ac-rail" style="--p:{progress}%">
				<span class="cl-ac-line" aria-hidden="true"></span>
				<span class="cl-ac-fill" aria-hidden="true"></span>
				<div class="cl-ac-tabs" role="tablist" aria-label="Etapas da jornada de Mariana">
					{#each steps as step, at (step.id)}
						<button
							bind:this={tabs[at]}
							type="button"
							role="tab"
							id="cl-ac-t-{at}"
							class="cl-ac-tab cl-ac-k-{step.kind}"
							class:is-on={at === index}
							class:is-done={at < index}
							aria-selected={at === index}
							aria-controls="cl-ac-p-{at}"
							aria-label="Etapa {at + 1}: {step.title}"
							tabindex={at === index ? 0 : -1}
							onclick={() => select(at, 'action_tab')}
							onkeydown={onKey}
						>
							<span class="cl-ac-dot"><Icon name={step.icon} size={16} /></span>
							<span class="cl-ac-lab">{step.short}</span>
						</button>
					{/each}
				</div>
			</div>

			<div class="cl-ac-panels">
				{#each steps as step, at (step.id)}
					<div
						class="cl-ac-panel cl-ac-k-{step.kind}"
						class:is-on={at === index}
						role="tabpanel"
						id="cl-ac-p-{at}"
						aria-labelledby="cl-ac-t-{at}"
						inert={at !== index}
					>
						<div class="cl-ac-copy">
							<h3>{step.title}</h3>
							<p class="cl-ac-text">{step.text}</p>
							<p class="cl-ac-benefit">
								<span aria-hidden="true"><Icon name="check" size={14} /></span>
								<span>{step.benefit}</span>
							</p>
						</div>

						<div class="cl-ac-ui">
							{#if at === 0}
								<div class="cl-ac-ig">
									<div class="cl-ac-card cl-ac-post">
										<div class="cl-ac-post-top">
											<span class="cl-ac-av cl-ac-av-brand" aria-hidden="true">ME</span>
											<span>
												<b>{IG_POST.account}</b>
												<small>{IG_POST.handle}</small>
											</span>
										</div>
										<p class="cl-ac-cap">{IG_POST.caption}</p>
										<div class="cl-ac-comment">
											<span class="cl-ac-av cl-ac-av-lead" aria-hidden="true">M</span>
											<span>
												<b>{IG_POST.commenter}</b>
												<mark class="cl-ac-kw">{IG_POST.comment}</mark>
											</span>
										</div>
										<p class="cl-ac-detect">
											<Icon name="bolt" size={13} />Palavra-chave <b>{IG_POST.keyword}</b> identificada
										</p>
									</div>
									<span class="cl-ac-arrow" aria-hidden="true"><Icon name="arrow" size={18} /></span
									>
									<div class="cl-ac-card cl-ac-dm">
										<p class="cl-ac-card-label">
											<Icon name="send" size={13} />Mensagem privada · link rastreado
										</p>
										<div class="cl-ac-bub">
											{#each IG_DM.paragraphs as paragraph (paragraph)}
												<p>{paragraph}</p>
											{/each}
											<span class="cl-ac-btn">{IG_DM.cta}</span>
										</div>
									</div>
								</div>
							{:else if at === 1}
								<div class="cl-ac-cap2">
									<div class="cl-ac-card cl-ac-form">
										<p class="cl-ac-card-label">
											<Icon name="target" size={13} />Página de captura
										</p>
										<b>{CAPTURE.title}</b>
										<span class="cl-ac-input">{CAPTURE.field}</span>
										<span class="cl-ac-btn">{CAPTURE.button}</span>
										<p class="cl-ac-id">
											<Icon name="link" size={13} />Origem preservada pelo link rastreado
										</p>
									</div>
									<span class="cl-ac-arrow" aria-hidden="true"><Icon name="arrow" size={18} /></span
									>
									<div class="cl-ac-card cl-ac-mails">
										<p class="cl-ac-card-label">
											<Icon name="mail" size={13} />Sequência de e-mails
										</p>
										<ul>
											{#each EMAIL_FLOW as mail (mail.id)}
												<li>
													<span class="cl-ac-mico" aria-hidden="true"
														><Icon name="mail" size={14} /></span
													>
													<span class="cl-ac-mtxt">
														<b>{mail.label}</b>
														<small>
															{mail.meta}
															{#if mail.clicked}<span class="cl-ac-chip"
																	><Icon name="click" size={12} />clique rastreado</span
																>{/if}
														</small>
													</span>
												</li>
											{/each}
										</ul>
									</div>
								</div>
							{:else if at === 2}
								<div class="cl-ac-card cl-ac-heat {heatClass}">
									<div class="cl-ac-heat-top">
										<span class="cl-ac-who">
											<span class="cl-ac-av cl-ac-av-lead" aria-hidden="true">M</span>
											<span>
												<b>Mariana</b>
												<small>Pulse Heat · indicador de interesse</small>
											</span>
										</span>
										<span class="cl-ac-score" aria-label="Pontuação atual {shown}">
											<b>{shown}</b>
											<small>{heatLabel}</small>
										</span>
									</div>
									<span class="cl-ac-hbar" aria-hidden="true">
										<i style="width:{shown}%"></i>
										{#each HEAT_STAGES as stage (stage.score)}
											<em style="left:{stage.score}%"></em>
										{/each}
									</span>
									<ol class="cl-ac-hlist">
										{#each HEAT_STAGES as stage, k (stage.score)}
											<li class:is-in={k <= heatAt} class:is-now={k === heatAt}>
												<span class="cl-ac-hnum">{stage.score}</span>
												<span>{stage.signal}</span>
											</li>
										{/each}
									</ol>
								</div>
							{:else if at === 3}
								<div class="cl-ac-co">
									<div class="cl-ac-card cl-ac-cart">
										<span class="cl-ac-cico" aria-hidden="true"><Icon name="cart" size={18} /></span
										>
										<span>
											<b>Mariana iniciou o checkout</b>
											<small>Método Elite · compra não identificada</small>
										</span>
									</div>
									<div class="cl-ac-card cl-ac-flow">
										<p class="cl-ac-card-label">
											<Icon name="bolt" size={13} />Automação configurada
										</p>
										<ol>
											{#each CHECKOUT_FLOW as node, k (node.id)}
												<li>
													<span class="cl-ac-fn" aria-hidden="true">{k + 1}</span>
													<span>{node.label}</span>
												</li>
											{/each}
										</ol>
									</div>
								</div>
							{:else}
								<div class="cl-ac-wa">
									<div class="cl-ac-card cl-ac-chat">
										<p class="cl-ac-card-label"><Icon name="chat" size={13} />WhatsApp · privado</p>
										<div class="cl-ac-bub cl-ac-bub-wa">
											{#each WA_RECOVERY.paragraphs as paragraph, k (k)}
												<p>
													{#each paragraph as seg, j (j)}
														{#if seg.variable}<mark class="cl-ac-var" data-v={seg.variable}
																>{seg.text}</mark
															>{:else}{seg.text}{/if}
													{/each}
												</p>
											{/each}
											<span class="cl-ac-btn cl-ac-var" data-v="link">{WA_RECOVERY.cta}</span>
										</div>
									</div>
									<div class="cl-ac-card cl-ac-vars">
										<p class="cl-ac-card-label">
											<Icon name="spark" size={13} />Variáveis dinâmicas
										</p>
										<ul>
											{#each WA_VARIABLES as variable (variable.id)}
												<li>
													<span class="cl-ac-var cl-ac-vlab" data-v={variable.id}
														>{variable.label}</span
													>
													<small>{variable.value}</small>
												</li>
											{/each}
										</ul>
									</div>
								</div>
							{/if}
						</div>
					</div>
				{/each}
				<div class="cl-ac-ctrl">
					<button
						type="button"
						class="cl-btn cl-btn-ghost cl-btn-sm"
						onclick={prev}
						disabled={index === 0}
					>
						<span class="cl-ac-flip"><Icon name="arrow" size={15} /></span>Voltar
					</button>
					<button
						type="button"
						class="cl-btn cl-btn-ghost cl-btn-sm cl-ac-play"
						onclick={play}
						aria-pressed={playing}
					>
						{playLabel}
					</button>
					<button
						type="button"
						class="cl-btn cl-btn-primary cl-btn-sm"
						onclick={next}
						disabled={atEnd}
					>
						Avançar<Icon name="arrow" size={15} />
					</button>
					<span class="cl-ac-count" aria-live="polite">Etapa {index + 1} de {TOTAL}</span>
				</div>
			</div>
		</div>

		<div class="cl-ac-close">
			<p>Uma jornada. Diferentes canais. Uma operação conectada.</p>
			<a class="cl-btn cl-btn-primary" href="#planos" onclick={cta}>
				Quero isso na minha operação<Icon name="arrow" size={16} />
			</a>
		</div>

		<div class="cl-ac-note">
			<p><em class="cl-tag">Prévia conceitual</em>{ACTION_NOTE_SHORT}</p>
			<details>
				<summary>Condições e limites</summary>
				<ul>
					{#each ACTION_NOTE_FULL as line (line)}
						<li>{line}</li>
					{/each}
				</ul>
			</details>
		</div>
	</div>
</section>
