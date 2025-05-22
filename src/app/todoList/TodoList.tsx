import {
  faDragon,
  faDungeon,
  faScroll,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Dispatch, SetStateAction } from 'react'
import type { TodoCreation, User } from '../page'
import './TodoList.scss'
interface IProps {
  titleAndPointsTodo: TodoCreation[]
  setTitleAndPointsTodo: Dispatch<SetStateAction<TodoCreation[]>>
  setUser: Dispatch<SetStateAction<User>>
  user: User
}

const TodoList = (props: IProps) => {
  const getColorBorderClass = (points: number) => {
    if (points === 25) return 'todoList__imageGreen'
    if (points === 50) return 'todoList__imageBlue'
    if (points === 100) return 'todoList__imageRed'
  }

  const getIconColorClass = (points: number) => {
    if (points === 25) return 'todoList__ease'
    if (points === 50) return 'todoList__medium'
    if (points === 100) return 'todoList__hard'
  }
  const GetImageDependingOnPoints = (points: number) => {
    if (points === 25) return faScroll
    if (points === 50) return faDungeon
    if (points === 100) return faDragon
    return faScroll
  }
  const DoneTodo = (index: number, points: number) => {
    AddPointsUserForDoneTodo(points)
    props.setTitleAndPointsTodo((prev) => {
      const newArr = [...prev]
      newArr.splice(index, 1)
      return newArr
    })
  }
  const AddPointsUserForDoneTodo = (points: number) => {
    props.setUser((prev) => ({
      ...prev,
      currentXp: prev.currentXp + points,
      totalXp: prev.totalXp + points,
    }))
  }

  const ConstructTodo = props.titleAndPointsTodo.map(
    (el: TodoCreation, index: number) => {
      return (
        <div key={index} className='todoList__body'>
          <div className={getColorBorderClass(Number(el.points))}>
            <FontAwesomeIcon
              className={getIconColorClass(Number(el.points))}
              icon={GetImageDependingOnPoints(Number(el.points))}
            />
          </div>
          <div className='todoList__title'>
            <div>{el.title}</div>
          </div>
          <div className='todoList__points'>{el.points} XP</div>
          <div className='todoList__checkbox'>
            <label className='custom-checkbox'>
              <input
                onClick={() => DoneTodo(index, Number(el.points))}
                type='checkbox'
              />
              <span className='checkmark'></span>
            </label>
          </div>
        </div>
      )
    }
  )

  return (
    <div className={`${props.titleAndPointsTodo.length > 0 ? 'todoList' : ''}`}>
      {props.titleAndPointsTodo && ConstructTodo}
    </div>
  )
}

export default TodoList
