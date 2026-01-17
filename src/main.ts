import { createPinia } from 'pinia';
import { createApp } from 'vue';

import App from './App.vue';
import router from './router';

// Vuetify
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg';
import { VIconBtn } from 'vuetify/labs/VIconBtn';
import 'vuetify/styles';

const app = createApp(App);

app.use(createPinia());
app.use(router);

const vuetify = createVuetify({
  components: {
    ...components,
    VIconBtn,
  },
  directives,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi,
    },
  },
});
app.use(vuetify);

app.mount('#app');
