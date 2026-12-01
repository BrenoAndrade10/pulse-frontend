<script lang="ts">
	import Icon from '../Icon.svelte';
	import type { Scenario } from './scenarios';

	let { scenario }: { scenario: Scenario } = $props();
</script>

<ol class="cl-sx" aria-label="Etapas de exemplo: {scenario.label}">
	{#each scenario.steps as step, index (step.id)}
		<li class="cl-sx-step">
			<span class="cl-sx-ico"><Icon name={step.icon} size={18} /></span>
			<span class="cl-sx-label"><small>{index + 1}</small>{step.label}</span>
		</li>
	{/each}
</ol>
