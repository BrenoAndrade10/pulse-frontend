import type { Segment } from './messages';

export type ActionKind = 'instagram' | 'email' | 'heat' | 'auto' | 'whatsapp';

export type ActionStep = {
	id: string;
	kind: ActionKind;
	icon: string;
	short: string;
	channel: string;
	title: string;
	text: string;
	benefit: string;
};

export const ACTION_STEPS: ActionStep[] = [
	{
		id: 'instagram_acquisition',
		kind: 'instagram',
		icon: 'instagram',
		short: 'Instagram',
		channel: 'Instagram',
		title: 'Aquisição pelo Instagram',
		text: 'Mariana comenta AULA numa publicação do expert. A Pulse identifica a palavra-chave e aciona uma mensagem privada elegível, com link rastreado.',
		benefit: 'Transforme o engajamento dos seus conteúdos em novas oportunidades.'
	},
	{
		id: 'capture_relationship',
		kind: 'email',
		icon: 'mail',
		short: 'Captação',
		channel: 'Captação e e-mail',
		title: 'Captação e relacionamento',
		text: 'Mariana se inscreve na página de captura. A partir dos dados disponíveis e de mecanismos válidos de identificação, sua jornada passa a ser acompanhada, com conteúdos personalizados por e-mail.',
		benefit: 'Construa relacionamento e acompanhe a evolução dos seus leads.'
	},
	{
		id: 'heat_intelligence',
		kind: 'heat',
		icon: 'flame',
		short: 'Heat',
		channel: 'Pulse Heat',
		title: 'Inteligência com Pulse Heat',
		text: 'Mariana interage com os conteúdos e volta à página de vendas. A pontuação acompanha o maior engajamento, como indicador de interesse.',
		benefit: 'Entenda quais leads demonstram maior interesse e priorize suas ações.'
	},
	{
		id: 'commercial_opportunity',
		kind: 'auto',
		icon: 'cart',
		short: 'Checkout',
		channel: 'Automação',
		title: 'Oportunidade comercial',
		text: 'Mariana inicia o checkout, mas a compra não é identificada. A automação configurada entra em ação.',
		benefit: 'Identifique oportunidades que poderiam passar despercebidas.'
	},
	{
		id: 'personalized_recovery',
		kind: 'whatsapp',
		icon: 'chat',
		short: 'Recuperar',
		channel: 'WhatsApp',
		title: 'Recuperação personalizada',
		text: 'Mariana recebe uma comunicação privada pelo WhatsApp, conforme as condições aplicáveis.',
		benefit: 'Escale sua comunicação sem perder a proximidade com seus leads.'
	}
];

export const JOURNEY_NODES = [
	{ label: 'Instagram', icon: 'instagram', step: 0 },
	{ label: 'Captação', icon: 'target', step: 1 },
	{ label: 'E-mail', icon: 'mail', step: 1 },
	{ label: 'Pulse Heat', icon: 'flame', step: 2 },
	{ label: 'Oportunidade comercial', icon: 'cart', step: 3 },
	{ label: 'Recuperação personalizada', icon: 'chat', step: 4 }
] as const;

export const IG_POST = {
	account: 'Método Elite',
	handle: '@metodoelite.exemplo',
	caption: 'Aula gratuita: os primeiros passos do Método Elite',
	commenter: 'mariana.exemplo',
	comment: 'AULA',
	keyword: 'AULA'
};

export const IG_DM = {
	paragraphs: [
		'Oi, Mariana! Que bom que você quer participar da nossa próxima aula.',
		'Preparei um conteúdo especial para mostrar os primeiros passos do Método Elite.',
		'Faça sua inscrição gratuita pelo link abaixo.'
	],
	cta: 'Garantir minha vaga'
};

export const CAPTURE = {
	title: 'Aula gratuita · Método Elite',
	field: 'mariana@exemplo.com',
	button: 'Quero me inscrever'
};

export const EMAIL_FLOW: { id: string; label: string; meta: string; clicked?: boolean }[] = [
	{ id: 'welcome', label: 'Boas-vindas ao Método Elite', meta: 'enviado após a inscrição' },
	{ id: 'c1', label: 'Aula 1 · Primeiros passos', meta: 'conteúdo da sequência', clicked: true },
	{
		id: 'c2',
		label: 'Aula 2 · Como estruturar sua oferta',
		meta: 'conteúdo da sequência',
		clicked: true
	}
];

export const HEAT_STAGES: { score: number; label: string; signal: string }[] = [
	{ score: 28, label: 'Conhecendo', signal: 'Abriu o e-mail de boas-vindas' },
	{ score: 54, label: 'Engajando', signal: 'Clicou nos links dos conteúdos' },
	{ score: 86, label: 'Alto interesse', signal: 'Voltou à página de vendas' }
];

export const CHECKOUT_FLOW: { id: string; label: string; icon: string }[] = [
	{ id: 'start', label: 'Identificar início do checkout', icon: 'cart' },
	{ id: 'wait', label: 'Aguardar 30 minutos', icon: 'clock' },
	{ id: 'check', label: 'Verificar novamente a compra', icon: 'repeat' },
	{ id: 'eligible', label: 'Avaliar elegibilidade de comunicação', icon: 'filter' },
	{ id: 'send', label: 'Acionar mensagem de recuperação', icon: 'send' }
];

export const WA_RECOVERY: { paragraphs: Segment[][]; cta: string } = {
	paragraphs: [
		[{ text: 'Oi, ' }, { text: 'Mariana', variable: 'nome' }, { text: '! Tudo bem?' }],
		[
			{ text: 'Sua inscrição no ' },
			{ text: 'Método Elite', variable: 'produto' },
			{ text: ' ' },
			{ text: 'ainda não foi concluída', variable: 'contexto' },
			{ text: '.' }
		],
		[
			{
				text: 'Ficou com alguma dúvida sobre o treinamento, o acesso às aulas ou as formas de pagamento?'
			}
		],
		[{ text: 'Nossa equipe está disponível para te ajudar.' }],
		[{ text: 'Você também pode retomar sua inscrição pelo link abaixo.' }]
	],
	cta: 'Retomar minha inscrição'
};

export const WA_VARIABLES: { id: string; label: string; value: string }[] = [
	{ id: 'nome', label: 'Primeiro nome', value: 'Mariana' },
	{ id: 'produto', label: 'Produto', value: 'Método Elite' },
	{ id: 'link', label: 'Link de recuperação', value: 'botão da mensagem' },
	{ id: 'contexto', label: 'Contexto comercial', value: 'inscrição não concluída' }
];

export const ACTION_NOTE_SHORT =
	'Dados fictícios, nada é enviado. Comunicações respeitam consentimento, elegibilidade, descadastro e as políticas de cada canal.';

export const ACTION_NOTE_FULL = [
	'A recuperação de checkout depende da integração e dos eventos necessários.',
	'A associação de identidades entre canais depende de mecanismos válidos, como o link rastreado ou o e-mail que o próprio contato informa.',
	'A personalização não simula uma comunicação escrita individualmente pelo expert.',
	'A pontuação do Pulse Heat indica interesse e não é uma previsão de compra.'
];
