type HeaderProps = {
  title: string,
  subTitle: string
}

const Header = ({title, subTitle}:HeaderProps) => {
  return (
    <div className="bg-company-primary text-center pb-12 p-4">
      <div className="flex justify-start ">
      </div>
      <div className="inline-block">
        <h1 className="text-4xl font-bold text-company-text mb-4 sm:text-6xl md:text-8xl lg:text-9xl">{title}</h1>
        <h2 className="text-company-secondary-text text-4xl animate-bounce">{subTitle}</h2>
      </div>
    </div>
  )
}

export default Header