import { Link } from 'react-router-dom';
import './pages.css';
export default function NotFound() { return <main className="inner-page page-intro"><span className="page-kicker">404 / NOT FOUND</span><h1>Off the <em>blueprint.</em></h1><p>Looks like this page doesn't exist.</p><Link className="page-button" to="/">Back home ↗</Link></main>; }
