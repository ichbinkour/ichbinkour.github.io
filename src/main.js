import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import { Navbar } from "buefy";
import VueHighlightJS from "vue-highlightjs";

Vue.use(VueHighlightJS);
Vue.use(Navbar);
Vue.config.productionTip = false;

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");
