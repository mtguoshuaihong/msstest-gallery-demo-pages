import { mountLegacyApp } from './app/mount.jsx';
import './styles/global.css';

const root = document.getElementById('root');
if (root) {
  mountLegacyApp(root);
}
