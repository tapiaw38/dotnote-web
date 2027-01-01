<script setup lang="ts">
import PhoneFrame from './PhoneFrame.vue'
</script>

<template>
  <div class="mobile">
    <div class="stage">
      <ol class="steps">
        <li class="s1"><strong>Pull to sync</strong><span>Drag the note list down to fetch your latest changes.</span></li>
        <li class="s2"><strong>Swipe to your library</strong><span>Notebooks, statuses and tags are one swipe away.</span></li>
        <li class="s3"><strong>Write in Markdown</strong><span>A format bar stays above the keyboard. It works offline.</span></li>
      </ol>
      <div class="device mock" role="img" aria-label="Animation: on a phone, pulling down the note list brings in a new note, a swipe opens the library, and a task is added to the note.">
        <PhoneFrame aria-hidden="true">
          <div class="list">
            <p class="search"><i class="burger"></i>Search notes</p>
            <p class="scope"><strong>All Notes</strong><span>Date Updated ↓</span></p>
            <div class="clip">
              <i class="spinner"></i>
              <div class="items">
                <div class="item fresh"><small>Home</small><strong>Packing list</strong><p><em>now</em><b>travel</b></p><span>- [x] Passport - [x] Camera</span></div>
                <div class="item"><small>Gateway › API design</small><strong>Rate limiting</strong><p><em>12 minutes ago</em><b>api</b><b class="spec">spec</b></p><span>## Decision Token bucket per API key</span></div>
                <div class="item"><small>Home</small><strong>Bread, take four</strong><p><em>2 days ago</em><b>kitchen</b></p><span>Same flour, 78% water</span></div>
                <div class="item"><small>Reading</small><strong>The Shape of Design</strong><p><em>3 days ago</em><b class="spec">books</b></p><span>Chapter 3: ask why before how</span></div>
              </div>
            </div>
            <i class="compose"><svg viewBox="0 0 24 24" width="21" height="21"><path d="M4 20l1-4.5L16.5 4 20 7.5 8.5 19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /></svg></i>
          </div>
          <div class="scrim"></div>
          <div class="drawer">
            <p class="brand"><img src="/logo.svg" alt="" width="22" height="22" />Dotnote</p>
            <p class="on">All Notes<span>8</span></p>
            <p class="head">Notebooks</p>
            <p>Gateway<span>4</span></p>
            <p>Home<span>3</span></p>
            <p>Reading<span>1</span></p>
            <p class="head">Tags</p>
            <p><i class="tag"></i>api<span>2</span></p>
            <p><i class="tag teal"></i>travel<span>1</span></p>
          </div>
          <div class="note">
            <p class="back">‹</p>
            <p class="title">Packing list</p>
            <p class="meta"><i class="dot"></i>Active <b>travel</b></p>
            <div class="code">
              <p><i class="mk">- [x]</i> Passport</p>
              <p><i class="mk">- [x]</i> Camera</p>
              <p><span class="type"><span class="txt"><i class="mk">- [ ]</i> Phone charger</span><span class="caret"></span></span></p>
            </div>
            <p class="bar"><b>B</b><em>I</em><s>S</s><span>H</span><span>☑</span><span>“</span></p>
          </div>
          <i class="finger"></i>
        </PhoneFrame>
      </div>
    </div>
    <label class="pause"><input type="checkbox" />Pause animation</label>
  </div>
</template>

<style scoped src="./phoneAnimation.css"></style>
