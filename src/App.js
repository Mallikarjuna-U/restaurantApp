import {useState, useEffect, useCallback} from 'react'
import Header from './components/Header'
import Menu from './components/Menu'
import Dish from './components/Dish'
import cartContext from './context/cartContext'
import './App.css'

const App = () => {
  const [restaurantData, setRestaurantData] = useState([])
  const [activeCategoryId, setActiveCategoryId] = useState(0)
  const [cartList, setCartList] = useState([])

  const getRestaurantData = useCallback(async () => {
    try {
      const response = await fetch(
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
      )
      if (response.ok) {
        const data = await response.json()
        const toCamelCase = key =>
          key.replace(/_([a-zA-Z])/g, (_, letter) => letter.toUpperCase())
        const convertToCamelCase = value => {
          if (Array.isArray(value)) {
            return value.map(item => convertToCamelCase(item))
          }
          if (value !== null && typeof value === 'object') {
            return Object.entries(value).reduce((acc, [key, val]) => {
              acc[toCamelCase(key)] = convertToCamelCase(val)
              return acc
            }, {})
          }
          return value
        }
        const updatedData = convertToCamelCase(data)
        setRestaurantData(updatedData)
      }
    } catch (error) {
      console.log(error)
    }
  }, [])

  useEffect(() => {
    getRestaurantData()
  }, [getRestaurantData])

  if (restaurantData.length === 0) {
    return <h1>Loading...</h1>
  }

  const {tableMenuList, restaurantName} = restaurantData[0]

  const onChangeCategory = index => {
    setActiveCategoryId(index)
  }

  const addCartItem = dish => {
    setCartList(prev => {
      const existingItem = prev.find(each => each.dishId === dish.dishId)
      if (existingItem) {
        return prev.map(each =>
          each.dishId === dish.dishId
            ? {...each, quantity: each.quantity + 1}
            : each,
        )
      }
      return [...prev, {...dish, quantity: 1}]
    })
  }

  const removeCartItem = dishId => {
    setCartList(prev =>
      prev
        .map(each =>
          each.dishId === dishId
            ? {...each, quantity: each.quantity - 1}
            : each,
        )
        .filter(each => each.quantity > 0),
    )
  }

  return (
    <cartContext.Provider
      value={{
        cartList,
        addCartItem,
        removeCartItem,
      }}
    >
      <div className="app-container">
        <Header restaurantName={restaurantName} />
        <ul className="menu-categories">
          {tableMenuList.map((category, index) => (
            <Menu
              key={category.menuCategoryId}
              eachCategory={category}
              index={index}
              isActive={activeCategoryId === index}
              onChangeCategory={onChangeCategory}
            />
          ))}
        </ul>

        <ul className="dishes">
          {tableMenuList[activeCategoryId].categoryDishes.map(eachDish => (
            <Dish key={eachDish.dishId} eachDish={eachDish} />
          ))}
        </ul>
      </div>
    </cartContext.Provider>
  )
}

export default App
