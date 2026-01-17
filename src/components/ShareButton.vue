<script setup lang="ts">
export interface ShareButtonProps {
  icon: string;
  onClick: () => void;
  iconColor: string;
  backgroundColor: string;
}

const props = defineProps<ShareButtonProps>();
</script>

<template>
  <v-icon-btn
    class="share_button"
    :icon="props.icon"
    :color="props.backgroundColor"
    :icon-color="props.iconColor"
    size="60px"
    icon-size="30px"
    @click="props.onClick"
  />
</template>
