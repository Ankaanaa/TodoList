'use client'

//TODO Сделать коммит о полном функционале создания todo

import { Dispatch, SetStateAction, useState } from 'react'
import './CreatTodoF.scss'
interface props {
  titleAndPointsTodo: TodoCreation[]
  setTitleAndPointsTodo: Dispatch<SetStateAction<TodoCreation[]>>
}

type TodoCreation = {
  title: string
  points: string
}

interface IDifficulties {
  Complexity: string
  points: string
}

const DifficultiesArr = [
  { Complexity: 'Easy', points: '25' },
  { Complexity: 'Medium', points: '50' },
  { Complexity: 'Hard', points: '100' },
]

const CreateTodoForm = (props: props) => {
  const [Difficulties, setDifficulties] =
    useState<IDifficulties[]>(DifficultiesArr)
  const [select, setSelect] = useState('25')
  const [title, setTitle] = useState('')
  const [isEnoughInputLength, setIsEnoughInputLength] = useState<boolean>(true)

  const mapDifficulties = Difficulties.map((el: IDifficulties) => {
    return (
      <option key={el.Complexity} value={el.points}>
        {el.Complexity}
      </option>
    )
  })

  const DisplayingSelectedItem = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelect(event.target.value)
    const index = Difficulties.findIndex(
      (el: IDifficulties) => el.points === event.target.value
    )
    if (index !== 0) RaiseSelectElToTop(index)
  }

  const RaiseSelectElToTop = (index: number) => {
    const { Complexity, points } = Difficulties[index]

    setDifficulties((prev) => {
      const newArr = [...prev]
      newArr.splice(index, 1)
      newArr.unshift({ Complexity: Complexity, points: points })
      return newArr
    })
  }

  const CheckFormBeforeCreateTodo = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault()
    if (title.trim().length > 8) {
      CreateTodo()
    } else {
      ErrNotEnoughLetters()
    }
  }

  const CreateTodo = () => {
    props.setTitleAndPointsTodo((prev) => ({
      ...prev,
      title: title,
      points: select,
    }))
    setTitle('')
  }

  const ErrNotEnoughLetters = () => {
    setIsEnoughInputLength(false)

    setTimeout(() => {
      setIsEnoughInputLength(true)
    }, 4000)
  }
  return (
    <div className='form'>
      <div className='form__title'>New Quest</div>
      <form>
        <div className='form__container'>
          <label
            className={`form__unFocus ${title && 'form__focus'}`}
            htmlFor='inp1'
          >
            Title
          </label>
          <input
            id='inp1'
            type='text'
            className={`form__input ${
              !isEnoughInputLength && 'form__inputErr'
            }`}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label
            className={`form__labelError ${
              !isEnoughInputLength && 'form__smallCharacters'
            }`}
          >
            At least 8 characters
          </label>
        </div>
        <div>
          <select
            value={select}
            onChange={(event) => DisplayingSelectedItem(event)}
            className='form__select'
          >
            {mapDifficulties}
          </select>
        </div>
        <div className='form__buttonRight'>
          <button
            className='form__button'
            onClick={(e) => CheckFormBeforeCreateTodo(e)}
          >
            Add
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateTodoForm
