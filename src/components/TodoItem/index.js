// Write your code here
import './index.css'

const TodoItem = props => {
  const {itemDetails, deleteUser} = props
  const {id, title} = itemDetails

  const onDelete = () => {
    deleteUser(id)
  }

  return (
    <li className="item-container">
      <p className="para">{title}</p>
      <button type="button" onClick={onDelete} className="button">
        Delete
      </button>
    </li>
  )
}

export default TodoItem
