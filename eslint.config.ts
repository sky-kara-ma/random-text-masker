import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import pluginVue from 'eslint-plugin-vue';
import { globalIgnores } from 'eslint/config';
import fs from 'node:fs';

const autoImportConfig = JSON.parse(
  fs.readFileSync(new URL('./.eslintrc-autoimport.json', import.meta.url), 'utf8'),
);
export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,ts,mts,tsx}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  ...pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,

  skipFormatting,
  {
    languageOptions: {
      globals: {
        ...autoImportConfig.globals,
      },
    },
    rules: {
      semi: ['error', 'always'],
    },
  },
);
