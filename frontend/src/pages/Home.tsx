import { Link } from 'react-router'

function Home() {
  return (
    <div>
      <h1>Hello World</h1>
      <ul>
        <li>
          <Link to="/subpage-1">Subpage 1</Link>
        </li>
        <li>
          <Link to="/subpage-2">Subpage 2</Link>
        </li>
      </ul>
    </div>
  )
}

export default Home
