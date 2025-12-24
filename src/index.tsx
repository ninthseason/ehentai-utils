/* @refresh reload */
import { render } from 'solid-js/web';
import App from './App';
import "./index.css";

render(
  () => <App />,
  (() => {
    const app = document.createElement('div');
    document.body.append(app);
    return app;
  })(),
);
