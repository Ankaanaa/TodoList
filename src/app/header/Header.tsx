import style from './Header.module.scss'

const Header = () => {
  return (
    <header className={style.header}>
      <div className={style.container}>
        <div className={style.title}>Progressive Quest</div>
      </div>
    </header>
  )
}

export default Header
