<script setup lang="ts">
import { onMounted, ref } from 'vue'

type Release = { tag_name: string; draft: boolean; html_url: string; assets: { name: string; browser_download_url: string }[] }

const repository = 'tapiaw38/dotnote'
const releasePage = ref(`https://github.com/${repository}/releases?q=android-v&expanded=true`)
const apk = ref<{ name: string; url: string }>()

onMounted(async () => {
  try {
    const response = await fetch(`https://api.github.com/repos/${repository}/releases?per_page=100`)
    if (!response.ok) return
    const releases = (await response.json()) as Release[]
    for (const release of releases) {
      if (release.draft || !/^android-v\d+\.\d+\.\d+$/.test(release.tag_name)) continue
      const file = release.assets.find(({ name }) => /^dotnote-android-[\d.]+\.apk$/.test(name))
      if (!file) continue
      apk.value = { name: file.name, url: file.browser_download_url }
      releasePage.value = release.html_url
      return
    }
  } catch {
    return
  }
})
</script>

<template>
  <p v-if="apk">Download <a :href="apk.url">{{ apk.name }}</a>, the latest beta. Its checksum and changes are in the <a :href="releasePage">release notes</a>.</p>
  <p v-else>Download the newest APK from the <a :href="releasePage">Android beta releases</a>.</p>
</template>
