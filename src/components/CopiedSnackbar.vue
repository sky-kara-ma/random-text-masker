<script setup lang="ts">
const isCopied = defineModel<boolean>('isCopied', { default: false });
</script>

<template>
  <v-snackbar v-model="isCopied" timeout="2000" variant="flat" location="bottom">
    クリップボードにコピーしました

    <template v-slot:actions>
      <v-btn variant="text" @click="isCopied = false"> 閉じる </v-btn>
    </template>
  </v-snackbar>
</template>
