import '@backstage/cli/asset-types';
// Precisa vir antes do App: permite usar o Backstage por HTTP (ver polyfills.ts).
import './polyfills';
import ReactDOM from 'react-dom/client';
import App from './App';
import '@backstage/ui/css/styles.css';
import './theme/app.css';

ReactDOM.createRoot(document.getElementById('root')!).render(<App />);
