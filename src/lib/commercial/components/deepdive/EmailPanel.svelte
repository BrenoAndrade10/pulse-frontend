<script lang="ts">
	import '../../styles/communication.css';
	import '../../styles/channels.css';
	import EmailSequence from '../communication/EmailSequence.svelte';
	import { CONSENT_NOTE } from '../messages';
</script>

<div class="cl-sec cl-a-comm" id="comunicacao">
	<div class="cl-cm-stack">
		<EmailSequence />
	</div>
	<p class="cl-cm-note">{CONSENT_NOTE} Dados fictícios.</p>
</div>
