<template>
  <div class="phone">
    <div class="screen">
      <p class="status"><span>9:41</span><i class="signal"></i></p>
      <div class="view"><slot /></div>
      <i class="pill"></i>
    </div>
  </div>
</template>

<style scoped>
.phone { position: relative; width: var(--phone-w, 262px); height: var(--phone-h, 536px); padding: 8px; border-radius: 40px; background: linear-gradient(145deg, #4a4366, #17132b 38%, #2c2648); box-shadow: inset 0 0 0 1.5px rgb(255 255 255 / .2), 0 30px 60px -14px rgb(var(--shade) / .45); }
.phone::after { content: ''; position: absolute; inset: 8px; border-radius: 32px; background: linear-gradient(118deg, rgb(255 255 255 / .16), transparent 32%); pointer-events: none; }
.screen { position: relative; display: flex; flex-direction: column; height: 100%; overflow: hidden; border-radius: 32px; background: var(--a-surface); color: var(--a-ink); }
.status { display: flex; flex: none; align-items: center; justify-content: space-between; height: 32px; margin: 0; padding: 0 20px; font: 600 12px var(--body); }
.signal { width: 20px; height: 9px; border: 1.5px solid currentColor; border-radius: 3px; background: linear-gradient(90deg, currentColor 70%, transparent 0) content-box; padding: 1px; }
.view { position: relative; flex: 1; min-height: 0; overflow: hidden; }
.pill { position: absolute; left: 50%; bottom: 6px; z-index: 9; width: 82px; height: 4px; margin-left: -41px; border-radius: 4px; background: var(--a-ink); opacity: .6; }
</style>
