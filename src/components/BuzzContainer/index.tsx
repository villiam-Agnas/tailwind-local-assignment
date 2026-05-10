import { useEffect, useState } from "react"

type BuzzContainerType = {
  phrase: string,
}

const BuzzContainer = () => {

  const [phrase, setPhrase] = useState<string>("")
  const [favorites, setFavorites] = useState<string[]>([])

  const fetchPhrase = async (): Promise<void> => {
    try {
    const response = await fetch("https://corporatebs-generator.sameerkumar.website/")

    const data: BuzzContainerType = await response.json()

    setPhrase(data.phrase)
    } catch(error) {
      console.error("failed to fetch")
    }
  }

  useEffect(() => {
    const savedFavorites = localStorage.getItem("favorites")

    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites) as string[])
    }

    fetchPhrase()
  }, [])

  const addToFavorites = (): void => {
    if (favorites.includes(phrase)) return
    const updatedFavorites = [phrase, ...favorites]
    setFavorites(updatedFavorites)

    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    )
  }

  return (
    <div className="text-center flex flex-col gap-3 p-3 dark:bg-company-primary-dark">
      <button className="bg-company-secondary text-company-secondary-text w-fit self-center text-2l p-4 border rounded-sm cursor-pointer hover:animate-jump animate-ease-in-out" onClick={fetchPhrase}>New Buzzword!</button>
      <div key={phrase} className="animate-fade-left animate-ease-in-out bg-company-primary w-fit self-center p-4 border rounded-sm m-2">
        <p className="cursor-pointer text-company-text text-3xl lg:text-4xl dark:text-company-text-dark" onClick={() => navigator.clipboard.writeText(phrase)}>{phrase}</p>
        <p>click to copy!</p>
      </div>
      <button className="bg-company-secondary text-company-secondary-text w-fit self-center text-sm p-4 border rounded-sm cursor-pointer hover:animate-jump animate-ease-in-out" onClick={addToFavorites}>Add to favorite</button>
      <div className="mt-4 flex flex-col items-center gap-2">
        {favorites.map((item, index) => (
          <div key={index} className="bg-company-secondary w-fit self-center p-4 border rounded-sm m-3 dark:bg-company-primary">
           <p className="text-company-secondary-text text-2l" >{item}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BuzzContainer