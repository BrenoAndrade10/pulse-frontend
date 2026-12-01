<script lang="ts">
	import { section } from '../analytics/index.ts';
	import '../styles/pain.css';
	import Icon from './Icon.svelte';
	import { reveal } from './motion';

	const situations = [
		{ icon: 'flame', text: 'Quais leads demonstram maior interesse na oferta?' },
		{ icon: 'cart', text: 'Compras não concluídas que passam despercebidas' },
		{ icon: 'layers', text: 'Informações espalhadas em várias plataformas' },
		{ icon: 'send', text: 'Tempo gasto com segmentações e disparos manuais' }
	];
</script>

<section
	class="cl-sec cl-pain"
	id="pain"
	tabindex="-1"
	aria-labelledby="cl-pain-title"
	use:section={{ id: 'pain' }}
>
	<div class="cl-wrap">
		<div class="cl-pain-grid" use:reveal>
			<div class="cl-pain-head">
				<h2 id="cl-pain-title">Quanto da sua operação você realmente consegue enxergar?</h2>
				<p class="cl-sub">
					Você investe em tráfego, produz conteúdos, envia mensagens e abre carrinhos. Mas consegue
					entender o que acontece com seus leads entre todas essas etapas?
				</p>
			</div>
			<ul class="cl-pain-list">
				{#each situations as item (item.text)}
					<li>
						<span class="cl-pain-ico"><Icon name={item.icon} size={16} /></span>
						<span>{item.text}</span>
					</li>
				{/each}
			</ul>
		</div>
		<p class="cl-pain-close" use:reveal={{ delay: 80 }}>
			Você não precisa trabalhar mais para ter mais controle.
			<strong>Precisa que sua operação trabalhe de forma conectada.</strong>
		</p>
	</div>
</section>
