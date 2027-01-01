<template>
  <div class="recovery start">
    <div class="stage mock" role="img" aria-label="Animation: in Preferences, Sync, choose Turn on, copy the recovery code to keep it, type only its last group of four characters, and choose Confirm and turn on.">
      <div class="window" aria-hidden="true">
        <p class="bar"><img src="/logo.svg" alt="" width="16" height="16" />Preferences › Sync</p>
        <div class="screens">
          <div class="off">
            <p class="heading">Sync</p>
            <p class="hint">Sync keeps your notes available on your other devices.</p>
            <p class="actions"><span class="key main">Turn on<svg class="pointer p1" viewBox="0 0 24 24"><path d="M4 2l15 11.5-7 .9L8.6 21z" fill="#fff" stroke="#1b1540" stroke-width="1.6" stroke-linejoin="round" /></svg></span></p>
          </div>
          <div class="setup">
            <p class="hint">Save this recovery code somewhere safe.</p>
            <p class="code">DEMO-CODE-NOTE-REAL-DEMO-CODE-<b class="last">K7QM</b></p>
            <p class="actions"><span class="key">Copy<svg class="pointer p2" viewBox="0 0 24 24"><path d="M4 2l15 11.5-7 .9L8.6 21z" fill="#fff" stroke="#1b1540" stroke-width="1.6" stroke-linejoin="round" /></svg></span><span class="key">Hide code</span></p>
            <p>Last group of the recovery code<span class="field"><span class="typed">K7QM</span></span></p>
            <p class="actions"><span class="key main">Confirm and turn on<svg class="pointer p3" viewBox="0 0 24 24"><path d="M4 2l15 11.5-7 .9L8.6 21z" fill="#fff" stroke="#1b1540" stroke-width="1.6" stroke-linejoin="round" /></svg></span></p>
          </div>
          <div class="done">
            <p class="heading">Sync</p>
            <p><span class="good">✓</span> Status: Up to date</p>
            <p class="actions"><span class="key">Sync now</span><span class="key">Show recovery code</span></p>
          </div>
        </div>
      </div>
    </div>
    <label class="pause"><input type="checkbox" />Pause animation</label>
  </div>
</template>

<style scoped src="./syncStart.css"></style>
