<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { features, loadPlans, price, type Plan } from './plans'

const plans = ref<Plan[]>([])
const status = ref('Loading plans…')

onMounted(async () => {
  try {
    plans.value = await loadPlans()
    status.value = plans.value.length ? '' : 'No plans are available right now.'
  } catch {
    status.value = 'The plans could not be loaded. Try again later.'
  }
})
</script>

<template>
  <div class="plans">
    <p v-if="status" role="status">{{ status }}</p>
    <ul v-else>
      <li v-for="plan in plans" :key="plan.id">
        <strong class="name">{{ plan.name }}</strong>
        <span class="price">{{ price(plan) }}</span>
        <span v-for="feature in features(plan)" :key="feature">{{ feature }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.plans { margin: clamp(28px, 4vw, 52px) 0 0; color: var(--ink-body); }
ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 16px; margin: 0; padding: 0; list-style: none; }
li { display: flex; flex-direction: column; gap: 4px; margin: 0; padding: 20px 22px; border: 1px solid var(--line); border-radius: 14px; background: var(--panel); font-size: 16px; }
.name { font: 700 21px var(--display); color: var(--ink); }
.price { margin-bottom: 8px; font-weight: 650; color: var(--violet); }
</style>
