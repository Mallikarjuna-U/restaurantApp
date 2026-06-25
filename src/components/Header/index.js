import Cart from '../Cart'
import './index.css'

const Header = props => {
  const {restaurantName} = props
  return (
    <nav className="nav-header">
      <h1 className="website-name">{restaurantName}</h1>
      <div className="my-orders-container">
        <p className="my-orders-name">My orders</p>
        <Cart />
      </div>
    </nav>
  )
}

export default Header
