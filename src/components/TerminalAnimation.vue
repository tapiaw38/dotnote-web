<template>
  <div class="terminal">
    <div class="stage mock" role="img" aria-label="Animation: dotnote ls finds a note, dotnote edit opens it in Neovim, and saving with :w updates the note in the app while the editor stays open.">
      <div class="window tty" aria-hidden="true">
        <p class="bar">~/gateway</p>
        <div class="shell">
          <p><i class="prompt">$</i> <span class="type t1"><span class="txt">dotnote ls --tag ops</span><span class="caret"></span></span></p>
          <p class="row r1"><b>3f1c2a90</b><span class="extra">Active</span><span class="extra">Runbooks</span><span>Staging runbook</span><em>3h</em></p>
          <p class="row r2"><b>b81d04e7</b><span class="extra">On hold</span><span class="extra">Runbooks</span><span>Rotate the keys</span><em>2d</em></p>
          <p class="next"><i class="prompt">$</i> <span class="type t2"><span class="txt">dotnote edit 3f1c2a90</span><span class="caret"></span></span></p>
        </div>
        <div class="vim">
          <p><u>1</u><i class="hash">#</i> <i class="h">Before a load test</i></p>
          <p><u>2</u></p>
          <p><u>3</u><i class="mk">-</i> Tell the on-call</p>
          <p><u>4</u><span class="type t3"><span class="txt"><i class="mk">-</i> Watch the error rate</span><span class="caret"></span></span></p>
          <p class="tilde">~</p>
          <p class="line"><b><span class="insert">INSERT</span><span class="normal">NORMAL</span></b>Staging runbook</p>
          <p class="command">:w</p>
        </div>
      </div>

      <span class="wire" aria-hidden="true"><i class="packet"></i></span>

      <div class="window app" aria-hidden="true">
        <p class="bar"><img src="/logo.svg" alt="" width="16" height="16" />Dotnote<span class="synced">Updated</span></p>
        <div class="note">
          <p class="title">Staging runbook</p>
          <p class="meta"><i class="dot"></i>Active <b>ops</b></p>
          <div class="code">
            <p><i class="hash">#</i> <i class="h">Before a load test</i></p>
            <p>&nbsp;</p>
            <p><i class="mk">-</i> Tell the on-call</p>
            <p class="arrived"><i class="mk">-</i> Watch the error rate</p>
          </div>
        </div>
      </div>
    </div>
    <label class="pause"><input type="checkbox" />Pause animation</label>
  </div>
</template>

<style scoped src="./terminalAnimation.css"></style>
