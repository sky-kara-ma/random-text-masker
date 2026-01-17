<script setup lang="ts">
import { MaskConfig } from '@/utility/mask_config';
</script>

<template>
  <div class="disclaimer-text">
    変換には分かち書きライブラリ<a :href="MaskConfig.BUDOUX_URL">BudouX</a
    >を使用しています。AIは使用していません。
  </div>
</template>

<style scoped>
.disclaimer-text {
  color: #7e7e7e;
  font-size: 1rem;
  text-align: center;
}
</style>
