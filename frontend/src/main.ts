import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import './assets/global.scss';
import router from './router';
import VueFeather from 'vue-feather';

const app = createApp(App);
app.use(router);
app.use(createPinia());
app.mount('#app');
app.component('VueFeather', VueFeather);
