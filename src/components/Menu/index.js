import './index.css'

const MenuCard = props => {
  const {eachCategory, isActive, onChangeCategory, index} = props
  return (
    <li>
      <button
        type="button"
        onClick={() => onChangeCategory(index)}
        className={isActive ? 'active' : 'menu-item'}
      >
        {eachCategory.menuCategory}
      </button>
    </li>
  )
}

export default MenuCard
