import { createRoot } from 'react-dom/client';
// import App from './src/App'
import {AppRouter} from './src/AppRouter'
import './index.css'

const root = createRoot(document.getElementById('root'));
root.render(
    <AppRouter />
);