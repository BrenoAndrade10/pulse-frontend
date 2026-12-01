<script lang="ts">
	import { section, track } from '../analytics/index.ts';

	const items = [
		{
			id: 'available',
			q: 'A Pulse já está disponível?',
			a: 'Ainda não. A Pulse está em desenvolvimento e esta página apresenta uma prévia conceitual, com dados fictícios. Ao manifestar interesse, você entra na lista de acesso antecipado e acompanha as novidades.'
		},
		{
			id: 'early_access',
			q: 'O que significa solicitar acesso antecipado?',
			a: 'Significa registrar seu e-mail para receber novidades sobre o acesso à plataforma. É uma manifestação de interesse, sem compromisso de contratação.'
		},
		{
			id: 'charge',
			q: 'Serei cobrado ao realizar o cadastro?',
			a: 'Não. Nenhuma cobrança é feita neste momento.'
		},
		{
			id: 'price',
			q: 'O preço apresentado é definitivo?',
			a: 'Não. R$ 299/mês é o preço previsto de lançamento e pode ser ajustado. Recursos, limites e condições comerciais serão definidos antes da contratação.'
		},
		{
			id: 'comm_costs',
			q: 'Existem custos adicionais de comunicação?',
			a: 'Os custos de comunicação ainda não estão definidos e serão informados antes da contratação. Os envios também ficam sujeitos ao consentimento do contato e às políticas de cada canal.'
		},
		{
			id: 'models',
			q: 'A Pulse funciona para lançamentos e vendas no perpétuo?',
			a: 'Ela foi pensada para lançamentos pagos, lançamentos tradicionais e vendas no perpétuo. Os recursos exibidos são uma prévia conceitual e ainda estão em desenvolvimento.'
		},
		{
			id: 'integrations',
			q: 'Quais integrações estarão disponíveis?',
			a: 'Hotmart, Kiwify, Meta Ads, Telegram e plataformas de webinar estão entre as integrações planejadas, sem disponibilidade confirmada, parceria ou certificação. A lista final será comunicada antes da contratação.'
		}
	];

	const columns = [items.slice(0, 4), items.slice(4)];

	let open = $state('');

	const toggle = (id: string) => {
		if (open === id) {
			open = '';
			return;
		}
		open = id;
		track('FeatureExplore', { sectionId: 'faq', detail: `faq_${id}` });
	};
</script>

<section class="cl-sec" id="faq" aria-labelledby="cl-faq-title" use:section={{ id: 'faq' }}>
	<div class="cl-wrap">
		<div class="cl-head">
			<h2 id="cl-faq-title">Perguntas frequentes</h2>
		</div>
		<div class="cl-faq-cols">
			{#each columns as column, at (at)}
				<div class="cl-faq-col">
					{#each column as item (item.id)}
						<div class="cl-faq-item" class:is-open={open === item.id}>
							<h4>
								<button
									type="button"
									id="cl-faq-q-{item.id}"
									aria-expanded={open === item.id}
									aria-controls="cl-faq-a-{item.id}"
									onclick={() => toggle(item.id)}
								>
									<span>{item.q}</span>
									<svg
										viewBox="0 0 24 24"
										width="18"
										height="18"
										aria-hidden="true"
										focusable="false"
										><path
											d="M6 9l6 6 6-6"
											fill="none"
											stroke="currentColor"
											stroke-width="2"
											stroke-linecap="round"
											stroke-linejoin="round"
										/></svg
									>
								</button>
							</h4>
							<div
								id="cl-faq-a-{item.id}"
								class="cl-faq-a"
								role="region"
								aria-labelledby="cl-faq-q-{item.id}"
								hidden={open !== item.id}
							>
								<p>{item.a}</p>
							</div>
						</div>
					{/each}
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	#faq .cl-head {
		margin-bottom: 20px;
	}

	#faq .cl-faq-cols {
		display: grid;
		gap: 0 32px;
		align-items: start;
	}

	#faq .cl-faq-item {
		border-bottom: 1px solid var(--cl-line);
	}

	#faq .cl-faq-item h4 {
		margin: 0;
		font-size: 15px;
	}

	#faq .cl-faq-item button {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		width: 100%;
		min-height: 44px;
		padding: 8px 0;
		border: 0;
		background: transparent;
		color: var(--cl-fg);
		font-size: 14.5px;
		font-weight: 600;
		line-height: 1.35;
		text-align: left;
		cursor: pointer;
	}

	#faq .cl-faq-item button svg {
		flex: none;
		color: var(--cl-mut);
		transition: transform 0.2s ease;
	}

	#faq .cl-faq-item.is-open button svg {
		transform: rotate(180deg);
	}

	#faq .cl-faq-a {
		padding: 0 0 14px;
	}

	#faq .cl-faq-a p {
		color: var(--cl-mut);
		font-size: 14px;
		line-height: 1.55;
	}

	@media (min-width: 860px) {
		#faq .cl-faq-cols {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 719px) {
		#faq .cl-faq-item button {
			font-size: 16px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		#faq .cl-faq-item button svg {
			transition: none;
		}
	}
</style>
