<script setup lang="ts">
import PhoneFrame from './PhoneFrame.vue'
</script>

<template>
  <div class="recovery join">
    <div class="stage mock" role="img" aria-label="Animation: on the computer, show and copy the recovery code and save it in a password manager. On the phone, choose Dotnote Cloud, paste the complete code and choose Join.">
      <div class="window computer" aria-hidden="true">
        <p class="bar"><img src="/logo.svg" alt="" width="16" height="16" />Preferences › Sync</p>
        <div class="screens">
          <div class="active">
            <p class="heading">Sync</p>
            <p>Status: Up to date</p>
            <p class="actions"><span class="key">Show recovery code<svg class="pointer p1" viewBox="0 0 24 24"><path d="M4 2l15 11.5-7 .9L8.6 21z" fill="#fff" stroke="#1b1540" stroke-width="1.6" stroke-linejoin="round" /></svg></span></p>
          </div>
          <div class="shown">
            <p class="hint">Keep this code safe.</p>
            <p class="code">DEMO-CODE-NOTE-REAL-DEMO-CODE-K7QM</p>
            <p class="actions"><span class="key">Copy<svg class="pointer p2" viewBox="0 0 24 24"><path d="M4 2l15 11.5-7 .9L8.6 21z" fill="#fff" stroke="#1b1540" stroke-width="1.6" stroke-linejoin="round" /></svg></span></p>
          </div>
        </div>
      </div>
      <span class="wire w1" aria-hidden="true"><i class="packet"></i></span>
      <div class="vault" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z" /></svg>
        <div><strong>Your password manager</strong><small class="saved">Dotnote recovery code ••••</small></div>
      </div>
      <span class="wire w2" aria-hidden="true"><i class="packet"></i></span>
      <PhoneFrame aria-hidden="true">
        <div class="screens mobile">
          <div class="choose">
            <p class="title">Data synchronization</p>
            <p class="option">Don't sync ✓<small>Store notes only on this device</small></p>
            <p class="option">Dotnote Cloud<small>End-to-end encrypted sync</small><i class="finger f1"></i></p>
          </div>
          <div class="form">
            <p class="title">Data synchronization</p>
            <p class="hint">Enter the recovery code from another device.</p>
            <p>Recovery code<span class="field"><span class="typed">DEMO-CODE-NOTE-REAL-DEMO-CODE-K7QM</span></span></p>
            <p class="paste">Paste<i class="finger f2"></i></p>
            <p class="actions"><span class="key main">Join<i class="finger f3"></i></span><span class="key">Cancel</span></p>
          </div>
          <div class="synced">
            <p class="title">Data synchronization</p>
            <p class="option">Don't sync<small>Store notes only on this device</small></p>
            <p class="option">Dotnote Cloud <span class="good">✓</span><small>End-to-end encrypted sync</small></p>
            <p>Status: Up to date</p>
          </div>
        </div>
      </PhoneFrame>
    </div>
    <label class="pause"><input type="checkbox" />Pause animation</label>
  </div>
</template>

<style scoped src="./syncJoin.css"></style>
