<script lang="ts">
	import '../styles/future.css';
	import { onVisible, section } from '../analytics/index.ts';
	import Icon from './Icon.svelte';
	import { reveal } from './motion';

	const integrations = ['Hotmart', 'Kiwify', 'Meta Ads', 'Telegram', 'Webinar', 'Outras conexões'];

	const uses = [
		'Interpretação dos dados da operação',
		'Identificação de padrões comportamentais',
		'Sugestões de segmentação',
		'Recomendações comerciais'
	];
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
			<h2 id="cl-future-title">Um ecossistema pensado para evoluir com sua operação.</h2>
		</header>

		<div class="cl-future-grid">
			<div class="cl-future-col">
				<p class="cl-card-title">
					<Icon name="plug" size={18} />Integrações
					<em class="cl-tag cl-tag-plan">Planejado</em>
				</p>
				<ul class="cl-future-chips">
					{#each integrations as item (item)}
						<li>{item}</li>
					{/each}
				</ul>
			</div>

			<div
				class="cl-future-col"
				use:onVisible={{ event: 'FeatureView', props: { featureId: 'ai' }, ratio: 0.5, once: true }}
			>
				<p class="cl-card-title">
					<Icon name="spark" size={18} />Inteligência artificial
					<em class="cl-tag cl-tag-plan">Planejado</em>
				</p>
				<ul class="cl-future-chips">
					{#each uses as item (item)}
						<li>{item}</li>
					{/each}
				</ul>
			</div>
		</div>

		<p class="cl-future-note">
			Nada nesta faixa está disponível hoje. Nomes de plataformas são citados como referência, sem
			parceria ou certificação.
		</p>
	</div>
</section>
