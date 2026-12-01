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
			'Acompanhe a jornada desde a compra do ingresso até a oferta principal.',
			'Automatize confirmações, lembretes e comunicações segmentadas.'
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
			'Organize os CPLs, programe disparos e acompanhe o engajamento dos leads até a abertura do carrinho.'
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
			'Construa réguas contínuas de relacionamento, identifique sinais de interesse e configure ações de recuperação.'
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
