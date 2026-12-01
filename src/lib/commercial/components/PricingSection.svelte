<script lang="ts">
	import '../styles/future.css';
	import { onVisible, section, track } from '../analytics/index.ts';
	import { signup } from '../signup.svelte.ts';
	import Icon from './Icon.svelte';
	import { reveal } from './motion';

	const plan = { planId: 'pulse_starter', displayedPrice: 299, currency: 'BRL' };

	const proposal = [
		'Visibilidade da jornada dos seus leads',
		'Pulse Heat: inteligência comportamental',
		'Automações e comunicação multicanal',
		'Gestão integrada da operação',
		'Personalização de comunicações'
	];

	const interest = () => {
		track('PlanInterest', { ...plan, ctaSource: 'pricing_card' });
		signup.open({ source: 'pricing', ...plan });
	};
</script>

{#snippet lines(kind: string)}
	<div class="cl-of-lines cl-of-lines-{kind}">
		<p class="cl-plan-sub">
			Proposta central <em class="cl-tag cl-tag-plan">Recursos planejados</em>
		</p>
		<ul class="cl-checks">
			{#each proposal as line (line)}
				<li><Icon name="check" size={18} />{line}</li>
			{/each}
		</ul>
	</div>
{/snippet}

<section
	class="cl-sec cl-a-plan"
	id="planos"
	tabindex="-1"
	aria-labelledby="cl-plan-title"
	use:section={{ id: 'pricing' }}
>
	<div class="cl-wrap">
		<div class="cl-of">
			<header class="cl-of-head" use:reveal>
				<p class="cl-eyebrow">FAÇA PARTE DA PRIMEIRA GERAÇÃO PULSE</p>
				<h2 id="cl-plan-title">Uma nova forma de gerenciar seus lançamentos.</h2>
				<p class="cl-sub">
					Conheça uma plataforma pensada para quem quer crescer sem aumentar a complexidade da
					operação.
				</p>
				{@render lines('side')}
			</header>

			<div class="cl-card cl-plan" use:reveal={{ delay: 80 }}>
				<div class="cl-plan-top">
					<p class="cl-plan-name">Pulse Starter</p>
					<div
						class="cl-price"
						use:onVisible={{
							event: 'ViewPricing',
							props: { ...plan },
							ratio: 0.6,
							once: true
						}}
					>
						<b>R$ 299</b><span>/mês</span>
					</div>
				</div>
				<p class="cl-price-note">Preço previsto de lançamento.</p>
				{@render lines('card')}
				<button type="button" class="cl-btn cl-btn-primary cl-btn-block" onclick={interest}>
					Tenho interesse neste plano
				</button>
				<p class="cl-note">
					Sem cobrança neste momento. Manifeste seu interesse e acompanhe o lançamento da Pulse.
					Recursos, limites, custos de comunicação e condições comerciais serão definidos antes da
					contratação.
				</p>
			</div>
		</div>
	</div>
</section>
