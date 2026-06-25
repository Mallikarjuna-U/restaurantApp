import {FaShoppingCart} from 'react-icons/fa'
import {useContext} from 'react'
import cartContext from '../../context/cartContext'
import './index.css'

const Cart = () => {
  const {cartList} = useContext(cartContext)
  const cartCount = cartList.reduce((a, b) => a + b.quantity, 0)
  return (
    <div className="cart-container">
      <FaShoppingCart />
      <p className="cart-count">{cartCount}</p>
    </div>
  )
}

export default Cart
