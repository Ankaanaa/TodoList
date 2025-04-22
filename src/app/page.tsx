'use client'
import { useState } from 'react'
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
  return (
    <div className={styles.main__page}>
      <div className={styles.main__body}>
        <div className={styles.main__column}>
          <HeroFrame level={user.level} />
        </div>
      </div>
    </div>
  )
}
