<script setup lang="ts">
import CopiedSnackbar from '@/components/CopiedSnackbar.vue';
import ShareButton from '@/components/ShareButton.vue';
import { useClipboard } from '@/composables/use_clipboard';
import { useShareTwitter } from '@/composables/use_share_twitter';
import { useTextMasker } from '@/composables/use_text_masker';
import { MaskConfig } from '@/utility/mask_config';
import { mdiContentCopy, mdiTwitter } from '@mdi/js';
import { ref } from 'vue';

const inputText = ref('');

const { maskedText, maskProbability, executeMasking } = useTextMasker();
const { copyToClipboard, isCopied } = useClipboard();
const { shareOnTwitter } = useShareTwitter();

const handleConvert = () => {
  executeMasking(inputText.value);
};
</script>

<template>
  <v-row justify="center">
    <v-col cols="12" sm="10" md="8" lg="6">
      <div class="d-flex justify-center my-4">
        <a :href="MaskConfig.REPOSITORY_URL" target="_blank" rel="noopener noreferrer"
          >使い方・ソースコード</a
        >
      </div>

      <v-textarea
        v-model="inputText"
        label="テキスト"
        variant="outlined"
        persistent-hint
        no-resize
        style="height: 20vh"
        :counter="MaskConfig.MAX_LENGTH"
        :maxlength="MaskConfig.MAX_LENGTH"
      ></v-textarea>
      <div>
        <div class="text-caption">変換量: {{ Math.round(maskProbability * 100) }}%</div>
        <v-slider v-model="maskProbability" min="0" max="1" step="0.01" color="orange" hide-details>
          <template v-slot:prepend>
            <span class="text-caption">0%</span>
          </template>

          <template v-slot:append>
            <span class="text-caption">100%</span>
          </template>
        </v-slider>
      </div>
      <v-btn
        :disabled="!inputText.trim()"
        class="mt-5 mb-5"
        size="large"
        block
        @click="handleConvert"
      >
        変換する
      </v-btn>

      <v-card v-if="maskedText" variant="outlined">
        <v-card-text
          class="overflow-y-auto"
          style="
            white-space: pre-wrap;
            font-size: 1.1rem;
            line-height: 1.8;
            overflow-wrap: anywhere;
            height: 20vh;
          "
        >
          {{ maskedText }}
        </v-card-text>
      </v-card>
      <v-row v-if="maskedText" justify="center" class="ga-5 mt-5 mb-5">
        <share-button
          :icon="mdiContentCopy"
          :onClick="() => copyToClipboard(maskedText)"
          icon-color="#E0E0E0"
          background-color="#333333"
        />
        <share-button
          :icon="mdiTwitter"
          :onClick="() => shareOnTwitter(maskedText)"
          background-color="#1DA1F2"
          icon-color="#E0E0E0"
        />
      </v-row>
      <unofficial-notice />
    </v-col>
  </v-row>
  <copied-snackbar :isCopied="isCopied" />
</template>
