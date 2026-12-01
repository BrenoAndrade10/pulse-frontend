import type { OperationType, ScenarioId } from '../../contract.ts';

export type Step = { id: string; icon: string; label: string };

export type Scenario = {
	id: OperationType;
	scenario: ScenarioId;
	label: string;
	accent: string;
	description: string[];
	situation: string;
	benefit: string;
	steps: Step[];
};

export const scenarios: Scenario[] = [
	{
		id: 'paid_launch',
		scenario: 'strategy_paid_launch',
		label: 'Lançamento pago',
		accent: '#ff7a59',
		description: [
			'Acompanhe a jornada desde a aquisição e compra do ingresso até o engajamento no evento.',
			'Identifique oportunidades relacionadas à oferta principal e use a comunicação para executar a estratégia.'
		],
		situation:
			'Um participante compra o ingresso de um evento pago e, depois, visita a página da oferta principal.',
		benefit: 'Uma visão única do participante, da compra do ingresso à oferta principal.',
		steps: [
			{ id: 'ticket', icon: 'cart', label: 'Ingresso comprado' },
			{ id: 'confirmation', icon: 'send', label: 'Confirmação e lembrete' },
			{ id: 'offer', icon: 'click', label: 'Visita a oferta' },
			{ id: 'opportunity', icon: 'spark', label: 'Oportunidade identificada' }
		]
	},
	{
		id: 'traditional_launch',
		scenario: 'strategy_traditional_launch',
		label: 'Lançamento tradicional',
		accent: '#38bdf8',
		description: [
			'Acompanhe a captação, a entrada nos grupos, o consumo dos conteúdos, o engajamento e as oportunidades durante a abertura do carrinho.'
		],
		situation:
			'Você faz um lançamento com três CPLs e precisa coordenar a comunicação enquanto acompanha o comportamento dos leads.',
		benefit: 'Comunicação coordenada e oportunidades visíveis durante todo o lançamento.',
		steps: [
			{ id: 'signup', icon: 'user', label: 'Lead se inscreve' },
			{ id: 'reminders', icon: 'clock', label: 'Lembretes dos CPLs' },
			{ id: 'interaction', icon: 'click', label: 'Interage com conteúdos' },
			{ id: 'segmented', icon: 'send', label: 'Mensagem segmentada' }
		]
	},
	{
		id: 'evergreen',
		scenario: 'strategy_evergreen',
		label: 'Vendas no perpétuo',
		accent: '#3ddc97',
		description: [
			'Entenda a origem dos leads, acompanhe seu comportamento ao longo do relacionamento e identifique oportunidades comerciais continuamente.'
		],
		situation: 'Um lead demonstra interesse pela sua oferta, mas ainda não realiza a compra.',
		benefit: 'Sinais de interesse viram novas oportunidades comerciais, sem trabalho manual.',
		steps: [
			{ id: 'entry', icon: 'user', label: 'Lead entra na operação' },
			{ id: 'interest', icon: 'click', label: 'Acessa a oferta' },
			{ id: 'checkout', icon: 'cart', label: 'Checkout sem concluir' },
			{ id: 'recovery', icon: 'repeat', label: 'Ação de recuperação' }
		]
	}
];
