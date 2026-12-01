<script lang="ts">
	import '../styles/benefits.css';
	import { section } from '../analytics/index.ts';
	import Icon from './Icon.svelte';
	import IntermediateCta from './IntermediateCta.svelte';
	import { LEADS, MESSAGE_MODELS, fill } from './messages';
	import PhoneChat, { type PhoneMessage } from './PhoneChat.svelte';
	import { reveal } from './motion';

	const benefits = [
		{
			icon: 'eye',
			title: 'Tenha controle sobre seus leads',
			text: 'Entenda de onde vieram, como interagiram e em qual momento da jornada estão.'
		},
		{
			icon: 'target',
			title: 'Identifique novas oportunidades',
			text: 'Utilize sinais comportamentais para priorizar leads e ações comerciais.'
		},
		{
			icon: 'repeat',
			title: 'Reduza o trabalho operacional',
			text: 'Programe comunicações e configure automações que executem tarefas repetitivas.'
		},
		{
			icon: 'chat',
			title: 'Personalize sua comunicação em escala',
			text: 'Utilize dados e contexto para construir mensagens relevantes para cada lead.'
		}
	];

	const model = MESSAGE_MODELS.variables_model;
	const pair = [LEADS[0], LEADS[1]];

	const messageFor = (index: number): PhoneMessage => ({
		id: `benefit-${pair[index].id}`,
		from: 'brand',
		text: '',
		time: '08:00',
		rich: {
			paragraphs: model.paragraphs
				.slice(0, 2)
				.map((paragraph) => fill(paragraph, pair[index].values)),
			cta: model.cta
		}
	});
</script>

<section
	class="cl-sec cl-a-benefits"
	id="beneficios"
	tabindex="-1"
	aria-labelledby="cl-ben-title"
	use:section={{ id: 'benefits' }}
>
	<div class="cl-wrap">
		<header class="cl-head" use:reveal>
			<h2 id="cl-ben-title">
				Mais inteligência para sua operação. Mais tempo para sua estratégia.
			</h2>
		</header>

		<div class="cl-bn">
			<div class="cl-bn-main">
				<ul class="cl-bn-list">
					{#each benefits as item (item.title)}
						<li>
							<span class="cl-bn-ico"><Icon name={item.icon} size={18} /></span>
							<div>
								<h3>{item.title}</h3>
								<p>{item.text}</p>
							</div>
						</li>
					{/each}
				</ul>
				<IntermediateCta
					label="Conhecer o plano da Pulse"
					kind="pricing"
					target="planos"
					ctaSource="benefits_cta"
				/>
			</div>

			<figure class="cl-bn-demo" aria-label="Uma mensagem, duas versões personalizadas">
				<div class="cl-bn-pair">
					{#each pair as lead, index (lead.id)}
						<div class="cl-bn-col">
							<p class="cl-bn-lead"><i aria-hidden="true"></i>{lead.firstName}</p>
							<PhoneChat channel="whatsapp" compact bare label="" messages={[messageFor(index)]} />
						</div>
					{/each}
				</div>
				<figcaption>
					A mesma mensagem, personalizada para cada lead. Prévia conceitual com dados fictícios.
				</figcaption>
			</figure>
		</div>
	</div>
</section>
