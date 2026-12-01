<script lang="ts">
	import '../../styles/communication.css';
	import '../../styles/channels.css';
	import ChannelHead from '../communication/ChannelHead.svelte';
	import DispatchExplorer from '../communication/DispatchExplorer.svelte';
	import PersonalizationDemo from '../communication/PersonalizationDemo.svelte';
	import { CONSENT_NOTE } from '../messages';
</script>

<div class="cl-sec cl-a-comm" id="comunicacao">
	<div class="cl-cm-stack">
		<div class="cl-sub-block cl-ch-block-wa">
			<ChannelHead
				channel="whatsapp"
				icon="chat"
				kicker="WhatsApp · proximidade e conversão"
				title="Uma campanha. Uma conversa para cada lead."
				desc="Mensagens individuais, programadas ou acionadas pelo comportamento, com o contexto de cada lead."
			/>
			<div class="cl-wa-stack">
				<PersonalizationDemo />
				<DispatchExplorer />
			</div>
		</div>
	</div>
	<p class="cl-cm-note">{CONSENT_NOTE} Dados fictícios.</p>
</div>
