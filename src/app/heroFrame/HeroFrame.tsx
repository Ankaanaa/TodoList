import Image from 'next/image'
import './heroImg.scss'
interface ILevel {
  level: number
}
const HeroFrame = (props: ILevel) => {
  const GetPhotoHeroForLvl = () => {
    switch (props.level) {
      case 1:
        return 'https://i.postimg.cc/c4FzXwpk/hero1.png'
      case 2:
        return 'https://i.postimg.cc/rwbPLcFS/hero2.png'
      case 3:
        return 'https://i.postimg.cc/B6f7XgFb/hero3.png'
      case 4:
        return 'https://i.postimg.cc/cH79Yn7m/hero4.png'
      case 5:
        return 'https://i.postimg.cc/T1CtNv45/hero5.png'
      default:
        return 'https://i.postimg.cc/c4FzXwpk/hero1.png'
    }
  }

  return (
    <>
      <Image
        className='heroImg'
        src={GetPhotoHeroForLvl()}
        width={300}
        height={300}
        alt='hero'
      />
    </>
  )
}

export default HeroFrame
