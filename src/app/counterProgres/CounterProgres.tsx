'use client'
import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import style from './CounterProgress.module.scss'
type User = {
  level: number
  currentXp: number
  totalXp: number
}

interface iXpProgress {
  currentXp: number
  level: number
  setUser: Dispatch<SetStateAction<User>>
}

const CounterProgres = (props: iXpProgress) => {
  const [heroClassName, setHeroClassName] = useState('')

  useEffect(() => {
    setHeroClassName(GetClassNameHeroForLvl())
  }, [props.level])

  const GetClassNameHeroForLvl = () => {
    switch (props.level) {
      case 1:
        return 'Novice'
      case 2:
        return 'Apprentice'
      case 3:
        return 'Adventurer'
      case 4:
        return 'Champion'
      case 5:
        return 'Mythic Hero'
      default:
        return 'Novice'
    }
  }
  const levelXpRequirements = [10, 100, 150, 200, 250, 300]

  const percentageFullnessProgressBar =
    (props.currentXp / levelXpRequirements[props.level]) * 100

  useEffect(() => {
    if (props.level < 5) {
      if (props.currentXp >= levelXpRequirements[props.level]) {
        props.setUser((prev) => ({
          totalXp: prev.totalXp + prev.currentXp,
          level: prev.level + 1,
          currentXp: 0,
        }))
      }
    }
  }, [props.currentXp])

  const prov = () => {
    props.setUser((prev) => ({
      ...prev,
      currentXp: prev.currentXp + 5,
    }))
  }
  return (
    <div className={style.CounterProg}>
      <div className={style.CounterProg__body}>
        <div
          className={style.CounterProg__heroClass}
          onClick={() => {
            prov()
          }}
        >
          {heroClassName}
        </div>
        <div className={style.CounterProg__progressStat}>
          {props.currentXp} / {levelXpRequirements[props.level]} XP
        </div>
      </div>
      <div className={style.CounterProg__progressBar}>
        <div
          style={{
            width: `${Math.round(percentageFullnessProgressBar)}%`,
            backgroundColor: '#d4af37',
            height: '100%',
            borderRadius: '25px',
            maxWidth: '100%',
          }}
        />
      </div>
    </div>
  )
}

export default CounterProgres
