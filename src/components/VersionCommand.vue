<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { latestVersion } from './latestVersion'

const props = defineProps<{ system: 'linux' | 'windows' }>()

const scripts = 'https://raw.githubusercontent.com/tapiaw38/dotnote/main'
const version = ref('0.1.0')

const command = computed(() =>
  props.system === 'linux'
    ? `curl -fsSL ${scripts}/install.sh | DOTNOTE_VERSION=${version.value} sh`
    : `$env:DOTNOTE_VERSION = '${version.value}'\nirm ${scripts}/install.ps1 | iex`,
)

onMounted(async () => {
  version.value = (await latestVersion()) ?? version.value
})
</script>

<template>
  <pre tabindex="0"><code>{{ command }}</code></pre>
</template>
