import type {JSX} from '@solidjs/web';
import './header.css';

const Header: () => JSX.Element = () => {
  return (
    <h1>
      <a href={'/'}>BinPastes</a>
      <img src="/favicon.png" alt="" />
    </h1>
  )
}

export default Header
