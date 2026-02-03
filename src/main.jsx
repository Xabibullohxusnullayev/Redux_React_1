import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import App from "./containers/app.jsx";
import store from "./redux/store.js";

createRoot(document.getElementById("root")).render(
    <Provider store={store}>
      <App />
    </Provider>
);
