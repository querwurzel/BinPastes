import type {JSX} from '@solidjs/web';
import './spinner.css';

const Spinner: () => JSX.Element = () => {
  return (
    <div class="lds-ellipsis">
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  )
}

export default Spinner;
