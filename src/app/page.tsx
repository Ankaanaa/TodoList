'use client'
import { useEffect, useLayoutEffect, useState } from 'react'
import CreateTodoForm from './CreateTodoForm/CreateTodoForm'
import CounterProgress from './counterProgres/CounterProgres'
import HeroFrame from './heroFrame/HeroFrame'
import styles from './page.module.scss'
import TodoList from './todoList/TodoList'
export type User = {
  level: number
  currentXp: number
  totalXp: number
}

export type TodoCreation = {
  title: string
  points: string
}
export default function renderMainPage() {
  const [user, setUser] = useState<User>({
    level: 1,
    currentXp: 0,
    totalXp: 0,
  })
  const [loading, setLoading] = useState(true)
  const [titleAndPointsTodo, setTitleAndPointsTodo] = useState<TodoCreation[]>(
    () => {
      if (typeof window !== 'undefined') {
        const GetSavedTodo = localStorage.getItem('todo')
        return GetSavedTodo ? JSON.parse(GetSavedTodo) : []
      }
      return []
    }
  )

  useEffect(() => {
    localStorage.setItem('todo', JSON.stringify(titleAndPointsTodo))
  }, [titleAndPointsTodo])

  useLayoutEffect(() => {
    const user = localStorage.getItem('user')
    if (user !== null) {
      setUser(JSON.parse(user))
    } else {
      setUser({
        level: 1,
        currentXp: 0,
        totalXp: 0,
      })
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!loading && user) {
      localStorage.setItem('user', JSON.stringify(user))
    }
  }, [user, loading])

  if (loading || !user) return <div>Загрузка...</div>

  return (
    <div className={styles.main__page}>
      <div className={styles.main__body}>
        <div className={styles.main__column}>
          <div className={styles.main__heroImage}>
            <HeroFrame level={user.level} />
            <div className={styles.main__quests}>Your Quests</div>
          </div>
        </div>
        <div className={styles.main__column__2}>
          <CounterProgress
            setUser={setUser}
            level={user.level}
            currentXp={user.currentXp}
          />
          <CreateTodoForm
            titleAndPointsTodo={titleAndPointsTodo}
            setTitleAndPointsTodo={setTitleAndPointsTodo}
          />
        </div>
      </div>
      <TodoList
        titleAndPointsTodo={titleAndPointsTodo}
        setTitleAndPointsTodo={setTitleAndPointsTodo}
        setUser={setUser}
        user={user}
      />
    </div>
  )
}
