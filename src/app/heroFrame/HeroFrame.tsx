import Image from 'next/image'

interface ILevel {
  level: number
}
const HeroFrame = (props: ILevel) => {
  const GetPhotoHeroForLvl = () => {
    switch (props.level) {
      case 1:
        return '#'
      case 2:
        return '#'
      case 3:
        return '#'
      case 4:
        return '#'
      case 5:
        return '#'
      default:
        return '#'
    }
  }

  return (
    <>
      <Image src={GetPhotoHeroForLvl()} alt='hero' />
    </>
  )
}

export default HeroFrame
