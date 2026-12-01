<script lang="ts">
	import '../../styles/communication.css';
	import '../../styles/channels.css';
	import InstagramAutomation from '../communication/InstagramAutomation.svelte';
	import { CONSENT_NOTE } from '../messages';
</script>

<div class="cl-sec cl-a-comm" id="comunicacao">
	<div class="cl-cm-stack">
		<InstagramAutomation />
	</div>
	<p class="cl-cm-note">{CONSENT_NOTE} Dados fictícios.</p>
</div>
