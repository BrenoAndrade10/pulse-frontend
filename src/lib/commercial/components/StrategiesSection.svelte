<script lang="ts">
	import '../styles/strategies.css';
	import { section, track } from '../analytics/index.ts';
	import type { OperationType } from '../contract.ts';
	import { reveal } from './motion';
	import SegmentedControl from './strategies/SegmentedControl.svelte';
	import StrategyDemo from './strategies/StrategyDemo.svelte';
	import { scenarios } from './strategies/scenarios';

	let op = $state<OperationType>('paid_launch');

	const scenario = $derived(scenarios.find((item) => item.id === op) ?? scenarios[0]);

	const choose = (id: string) => {
		const found = scenarios.find((item) => item.id === id);
		if (!found || found.id === op) return;
		op = found.id;
		track('OperationTypeSelected', { operationType: found.id, scenario: found.scenario });
	};
</script>

<section
	class="cl-sec cl-a-strat"
	id="estrategias"
	tabindex="-1"
	aria-labelledby="cl-strat-title"
	use:section={{ id: 'strategies' }}
>
	<div class="cl-wrap">
		<header class="cl-head" use:reveal>
			<h2 id="cl-strat-title">Sua estratégia muda. Sua operação continua conectada.</h2>
		</header>

		<div class="cl-st" style="--cl-accent:{scenario.accent};--cl-accent-soft:{scenario.accent}26">
			<SegmentedControl
				id="cl-op"
				label="Tipo de operação"
				options={scenarios.map(({ id, label }) => ({ id, label }))}
				value={op}
				onchoose={choose}
			/>

			<div class="cl-st-stack">
				{#each scenarios as item (item.id)}
					<article
						class="cl-st-pane"
						class:is-on={item.id === op}
						aria-hidden={item.id === op ? undefined : 'true'}
						inert={item.id === op ? undefined : true}
						style="--cl-accent:{item.accent};--cl-accent-soft:{item.accent}26"
					>
						<div class="cl-st-copy">
							{#each item.description as line (line)}
								<p class="cl-st-desc">{line}</p>
							{/each}
							<details class="cl-st-extra">
								<summary>Ver contexto e benefício</summary>
								<p class="cl-st-case"><b>Cenário</b>{item.situation}</p>
								<p class="cl-st-benefit"><b>Principal benefício</b>{item.benefit}</p>
							</details>
						</div>
						<div class="cl-st-visual">
							<StrategyDemo scenario={item} />
							<p class="cl-st-cap">Prévia conceitual. Exemplo fictício.</p>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>
