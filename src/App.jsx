import { useState } from "react"

const App = () => {
  const [choice, setChoice] = useState("")
  const [choices, setChoices] = useState([])
  const [finalChoice, setFinalChoice] = useState("")
  const handleChange = (event) => {
    setChoice(event.target.value)

    console.log(event.target.value)
  }
  const addChoice = () => {
    if (!choice.trim()) return

    setChoices([...choices, choice])
    setChoice("")
  }

  const choose = () => {
    if (choices.length === 0) return
    const randomIndex = Math.floor(Math.random() * choices.length)
    setFinalChoice(choices[randomIndex])
  }

    const remove = (choiceToRemove) => {
      setChoices(choices.filter(c => c != choiceToRemove))
  }
  return (
    <div>
      <h1>IDK</h1>
      <h2>Choice: {finalChoice}</h2>
      <p>The idea of this app comes from the decision fatigue where we don't want to make decision to save cognitive energy</p>
      <p>You use this app when u don't know which one to choose</p>
      <p>TODO: let user save their choice in a list with a name and load or add choice to the list and remove choice</p>
      <p>remove it as it got selected?</p>
      <input value={choice} onChange={handleChange}></input>
      <button onClick={addChoice}>Add</button>
      <button onClick={choose} disabled={choices.length === 0}>
        Choose
      </button>
      <ul>
        {choices.map((item, index) => (
          <li key={index}>{item} <button onClick={() => remove(item)}>remove</button></li>
        ))}
      </ul>
    </div>
  )
}

export default App
