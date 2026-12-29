<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { latestVersion } from './latestVersion'

const props = defineProps<{ system: 'linux' | 'windows' }>()

const scripts = 'https://raw.githubusercontent.com/tapiaw38/dotnote/main'
const version = ref<string>()

const command = computed(() => {
  if (props.system === 'linux') {
    const pin = version.value ? `DOTNOTE_VERSION=${version.value} ` : ''
    return `curl -fsSL ${scripts}/install.sh | ${pin}sh`
  }
  const pin = version.value ? `$env:DOTNOTE_VERSION = '${version.value}'\n` : ''
  return `${pin}irm ${scripts}/install.ps1 | iex`
})

onMounted(async () => {
  version.value = await latestVersion()
})
</script>

<template>
  <pre tabindex="0"><code>{{ command }}</code></pre>
</template>
