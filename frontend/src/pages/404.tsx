import type {JSX} from '@solidjs/web';

const NotFound: () => JSX.Element = () => {
  return (
    <div style="margin:1rem">
      <h3><i>404</i> Nothing around here :(</h3>
      <p>But your advertisement could be.</p>
      <p><a href={'/'}>Start over?</a></p>
    </div>
  )
}

export default NotFound;
