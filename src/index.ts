import { createApp, App } from "vue";
import "./style.css";
export default {
  install: (app: App<Element>) => {
    app.component("VueForgeButton", Button);
  },
};
