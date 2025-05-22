'use client'
import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import type { User } from '../page'
import style from './CounterProgress.module.scss'

interface IProps {
  currentXp: number
  level: number
  setUser: Dispatch<SetStateAction<User>>
}
const ClassNameHeroForLvl = [
  '#',
  'Novice',
  'Apprentice',
  'Adventurer',
  'Champion',
  'Mythic Hero',
]
const levelXpRequirements = [10, 100, 150, 200, 250, 300]

const CounterProgress = (props: IProps) => {
  const [heroClassName, setHeroClassName] = useState('')

  useEffect(() => {
    setHeroClassName(ClassNameHeroForLvl[props.level])
  }, [props.level])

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

  return (
    <div className={style.CounterProg}>
      <div className={style.CounterProg__body}>
        <div className={style.CounterProg__heroClass}>{heroClassName}</div>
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

export default CounterProgress
