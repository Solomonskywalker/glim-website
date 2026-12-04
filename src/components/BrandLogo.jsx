import logo from '../../photos/IMG-20261014-WA0006.jpg';

// Frame the round emblem within the original photo without changing the source.
export default function BrandLogo() {
  return <span className="glim-emblem" aria-hidden="true"><img src={logo} alt="" width="338" height="739" /></span>;
}
