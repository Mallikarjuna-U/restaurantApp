import {useContext} from 'react'
import cartContext from '../../context/cartContext'
import './index.css'

const Dish = props => {
  const {cartList, addCartItem, removeCartItem} = useContext(cartContext)

  const {eachDish} = props
  const {
    dishId,
    dishName,
    dishPrice,
    dishImage,
    dishCurrency,
    dishCalories,
    dishDescription,
    dishAvailability,
    addonCat,
  } = eachDish

  const cartItem = cartList.find(each => each.dishId === dishId)

  const quantity = cartItem ? cartItem.quantity : 0

  return (
    <li className="dish-container">
      <div className="dish">
        <h1>{dishName}</h1>
        <p>
          {dishCurrency} {dishPrice}
        </p>
        <p>{dishDescription}</p>

        {dishAvailability ? (
          <div className="quantity-container">
            <button type="button" onClick={() => removeCartItem(dishId)}>
              -
            </button>
            <p className="quantity"> {quantity} </p>
            <button type="button" onClick={() => addCartItem(eachDish)}>
              +
            </button>
          </div>
        ) : (
          <p>Not Available</p>
        )}

        {addonCat?.length > 0 && (
          <a style={{textDecoration: 'none'}} href="0">
            Customizations Available
          </a>
        )}
      </div>
      <p>{dishCalories} calories</p>
      <img src={dishImage} alt={dishName} width="120" />
    </li>
  )
}

export default Dish
