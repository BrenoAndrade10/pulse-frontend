<script lang="ts">
	import { section, track } from '../analytics/index.ts';
	import Icon from './Icon.svelte';
	import { countUp, live, parallax } from './motion';
	import { anchorClick } from './nav';

	const steps = [
		{ label: 'Interesse no Método Elite', done: true },
		{ label: 'Checkout iniciado', done: true },
		{ label: 'Recuperação programada', done: false }
	];

	const primary = (event: MouseEvent) => {
		track('HeroCTAClick', { ctaSource: 'hero_primary' });
		track('PricingClick', { ctaSource: 'hero_primary' });
		anchorClick(event, 'planos');
	};
	const secondary = (event: MouseEvent) => {
		track('HeroCTAClick', { ctaSource: 'hero_secondary' });
		anchorClick(event, 'pulse-em-acao');
	};
</script>

<section
	class="cl-sec cl-hero cl-a-hero"
	id="inicio"
	tabindex="-1"
	aria-labelledby="cl-hero-title"
	use:section={{ id: 'hero' }}
>
	<div class="cl-wrap cl-hero-grid">
		<div class="cl-hero-copy">
			<p class="cl-eyebrow cl-hero-eyebrow">INTELIGÊNCIA PARA LANÇAMENTOS E VENDAS NO PERPÉTUO</p>
			<h1 id="cl-hero-title">Toda a sua operação digital. Finalmente conectada.</h1>
			<p class="cl-lead">
				Entenda de onde vêm seus melhores leads, acompanhe toda a sua jornada, identifique
				oportunidades de venda e transforme dados em decisões e automações inteligentes.
			</p>
			<div class="cl-cta-row">
				<a class="cl-btn cl-btn-primary cl-hero-main" href="#planos" onclick={primary}
					>Quero acesso antecipado</a
				>
				<a class="cl-btn cl-btn-ghost" href="#pulse-em-acao" onclick={secondary}
					>Veja a Pulse em ação</a
				>
			</div>
			<p class="cl-hero-sign">Rastreie. Entenda. Automatize. Venda.</p>
		</div>

		<div class="cl-hv-wrap" use:live use:parallax>
			<div
				class="cl-hv"
				role="img"
				aria-label="Prévia conceitual da Pulse, com dados fictícios: Mariana demonstrou interesse no Método Elite, atingiu 86 pontos no Pulse Heat e iniciou um checkout cuja compra ainda não foi identificada. Uma automação de recuperação foi programada."
			>
				<div class="cl-hv-frame" aria-hidden="true">
					<div class="cl-hv-bar">
						<span class="cl-hv-title">Visão comercial</span>
						<em class="cl-tag">Prévia conceitual</em>
					</div>
					<div class="cl-hv-kpis">
						<div>
							<b use:countUp={{ to: 5240 }}>5.240</b><small>Leads acompanhados</small>
						</div>
						<div>
							<b>28%</b><small>Melhor proporção de Heat</small>
						</div>
						<div>
							<b use:countUp={{ to: 847, duration: 1000 }}>847</b><small
								>Leads com Heat elevado</small
							>
						</div>
						<div>
							<b use:countUp={{ to: 326, duration: 900 }}>326</b><small
								>Oportunidades comerciais</small
							>
						</div>
					</div>
					<div class="cl-hv-lead">
						<div class="cl-hv-ring">
							<svg viewBox="0 0 80 80" width="64" height="64">
								<circle class="cl-hv-track" cx="40" cy="40" r="32" />
								<circle class="cl-hv-arc" cx="40" cy="40" r="32" pathLength="100" />
							</svg>
							<b use:countUp={{ to: 86, duration: 1500 }}>86</b>
						</div>
						<div class="cl-hv-lead-txt">
							<p class="cl-hv-name">Mariana <span class="cl-chip cl-chip-hot">Pulse Heat</span></p>
							<p class="cl-hv-story">
								Mariana demonstrou interesse no Método Elite, atingiu 86 pontos no Pulse Heat e
								iniciou um checkout cuja compra ainda não foi identificada. Uma automação de
								recuperação foi programada.
							</p>
						</div>
					</div>
					<ol class="cl-hv-steps">
						{#each steps as step, index (step.label)}
							<li class:is-next={!step.done} style="--i:{index}">
								<span class="cl-hv-step-ico">
									<Icon name={step.done ? 'check' : 'bolt'} size={12} />
								</span>{step.label}
							</li>
						{/each}
					</ol>
				</div>
			</div>
		</div>
	</div>
</section>
