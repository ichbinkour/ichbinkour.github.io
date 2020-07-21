import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import { Navbar, Tag, Table } from "buefy";
import VueHighlightJS from "vue-highlightjs";

Vue.use(VueHighlightJS);
Vue.use(Navbar);
Vue.use(Tag);
Vue.use(Table);
Vue.config.productionTip = false;

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");
