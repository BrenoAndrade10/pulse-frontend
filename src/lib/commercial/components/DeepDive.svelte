<script lang="ts">
	import { tick, type Component } from 'svelte';
	import { section, track } from '../analytics/index.ts';
	import type { FeatureId, ScenarioId } from '../contract.ts';
	import '../styles/deepdive.css';
	import Icon from './Icon.svelte';
	import { prefersReducedMotion, reveal } from './motion';

	type Panel = {
		id: string;
		kind: string;
		icon: string;
		title: string;
		benefit: string;
		featureId: FeatureId;
		scenario?: ScenarioId;
		load: () => Promise<{ default: Component }>;
	};

	const panels: Panel[] = [
		{
			id: 'tracking',
			kind: 'tracking',
			icon: 'target',
			title: 'Explorar o tracking',
			benefit: 'A origem e as ações de cada lead.',
			featureId: 'tracking',
			scenario: 'lead_journey',
			load: () => import('./TrackingSection.svelte')
		},
		{
			id: 'heat',
			kind: 'heat',
			icon: 'flame',
			title: 'Conhecer o Pulse Heat',
			benefit: 'Priorize pelos sinais de interesse.',
			featureId: 'pulse_heat',
			scenario: 'pulse_heat',
			load: () => import('./HeatSection.svelte')
		},
		{
			id: 'automations',
			kind: 'auto',
			icon: 'bolt',
			title: 'Explorar as automações',
			benefit: 'Aja conforme o comportamento.',
			featureId: 'automations',
			scenario: 'behavioral_automations',
			load: () => import('./AutomationsSection.svelte')
		},
		{
			id: 'personalization',
			kind: 'whatsapp',
			icon: 'chat',
			title: 'Ver a personalização de mensagens',
			benefit: 'Uma campanha, uma conversa por lead.',
			featureId: 'whatsapp',
			scenario: 'whatsapp_personalization',
			load: () => import('./deepdive/WhatsappPanel.svelte')
		},
		{
			id: 'email',
			kind: 'email',
			icon: 'mail',
			title: 'Conhecer as campanhas de e-mail',
			benefit: 'Sequências por comportamento.',
			featureId: 'email',
			scenario: 'email_sequences',
			load: () => import('./deepdive/EmailPanel.svelte')
		},
		{
			id: 'instagram',
			kind: 'instagram',
			icon: 'instagram',
			title: 'Explorar as automações de Instagram',
			benefit: 'Responda comentários no privado.',
			featureId: 'instagram',
			scenario: 'instagram_automation',
			load: () => import('./deepdive/InstagramPanel.svelte')
		}
	];

	let open = $state<string | null>(null);
	let loaded = $state<Record<string, Component>>({});
	let failed = $state<Record<string, boolean>>({});
	let buttons: Record<string, HTMLButtonElement | undefined> = {};

	const load = (panel: Panel) => {
		failed[panel.id] = false;
		panel
			.load()
			.then((mod) => (loaded[panel.id] = mod.default))
			.catch(() => (failed[panel.id] = true));
	};

	const toggle = async (panel: Panel) => {
		if (open === panel.id) {
			open = null;
			return;
		}
		open = panel.id;
		track('FeatureExplore', {
			featureId: panel.featureId,
			scenario: panel.scenario,
			detail: `deepdive_open_${panel.id}`,
			ctaSource: 'deepdive'
		});
		if (!loaded[panel.id]) load(panel);
		await tick();
		buttons[panel.id]?.scrollIntoView({
			block: 'nearest',
			behavior: prefersReducedMotion() ? 'auto' : 'smooth'
		});
	};
</script>

<section
	class="cl-sec cl-a-deep"
	id="explorar"
	tabindex="-1"
	aria-labelledby="cl-dd-title"
	use:section={'deep_dive'}
>
	<div class="cl-wrap">
		<header class="cl-dd-head" use:reveal>
			<p class="cl-eyebrow">EXPLORAR A FUNDO</p>
			<h2 id="cl-dd-title">Quer ver mais de perto?</h2>
			<p class="cl-sub">Abra só o que interessar. Dados fictícios.</p>
		</header>

		<div class="cl-dd-list" use:reveal={{ delay: 80 }}>
			{#each panels as panel (panel.id)}
				{@const isOpen = open === panel.id}
				{@const Body = loaded[panel.id]}
				<div class="cl-dd-item cl-dd-k-{panel.kind}" class:is-open={isOpen}>
					<h3>
						<button
							bind:this={buttons[panel.id]}
							type="button"
							class="cl-dd-btn"
							id="cl-dd-b-{panel.id}"
							aria-expanded={isOpen}
							aria-controls="cl-dd-r-{panel.id}"
							onclick={() => toggle(panel)}
						>
							<span class="cl-dd-ico"><Icon name={panel.icon} size={18} /></span>
							<span class="cl-dd-txt">
								<b>{panel.title}</b>
								<small>{panel.benefit}</small>
							</span>
							<span class="cl-dd-chev" aria-hidden="true"><Icon name="arrow" size={16} /></span>
						</button>
					</h3>
					{#if isOpen}
						<div
							class="cl-dd-body"
							id="cl-dd-r-{panel.id}"
							role="region"
							aria-labelledby="cl-dd-b-{panel.id}"
						>
							{#if Body}
								<Body />
							{:else if failed[panel.id]}
								<div class="cl-dd-state" role="alert">
									<p>Não foi possível carregar esta demonstração.</p>
									<button
										type="button"
										class="cl-btn cl-btn-ghost cl-btn-sm"
										onclick={() => load(panel)}
									>
										Tentar de novo
									</button>
								</div>
							{:else}
								<div class="cl-dd-state" role="status" aria-live="polite">
									<span class="cl-dd-spin" aria-hidden="true"></span>
									<p>Carregando demonstração…</p>
								</div>
							{/if}
						</div>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</section>
