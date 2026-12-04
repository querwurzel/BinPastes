/* @refresh reload */
import {createRouter} from '@solidjs/router';
import {lazy} from 'solid-js';
import {render} from '@solidjs/web';
import type {JSX} from '@solidjs/web';
import App from './App';
import Create from './pages/create';
import Search from './pages/search';
import './index.css';

const Router = createRouter({
  routes: [
    { path: '/', component: Create },
    { path: '/paste/search', component: Search },
    { path: '/paste/:id', component: lazy(() => import('./pages/read')) },
    { path: '*404', component: lazy(() => import('./pages/404')) },
  ],
});

render((): JSX.Element => (
  <Router>
    {props => <App>{props.children}</App>}
  </Router>
), document.body);
