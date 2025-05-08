'use client'
import { useEffect, useLayoutEffect, useState } from 'react'
import CounterProgres from './counterProgres/CounterProgres'
import HeroFrame from './heroFrame/HeroFrame'
import styles from './page.module.scss'
type User = {
  level: number
  currentXp: number
  totalXp: number
}
export default function renderMainPage() {
  const [user, setUser] = useState<User>({
    level: 1,
    currentXp: 0,
    totalXp: 0,
  })
  const [loading, setLoading] = useState(true)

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
          </div>
        </div>
        <div className={styles.main__column__2}>
          <CounterProgres
            setUser={setUser}
            level={user.level}
            currentXp={user.currentXp}
          />
        </div>
      </div>
    </div>
  )
}
