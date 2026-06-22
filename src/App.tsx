import "./App.css"
import { useState } from "react"

function App() {
  const [day, setDay] = useState("")
  const [month, setMonth] = useState("")

  const handleDayAndMonthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.length > 2) {
      e.target.value = e.target.value.slice(0, 2)
    }

    if (e.target.name === "day") {
      setDay(e.target.value)
      return
    }

    setMonth(e.target.value)
    return
  }

  return (
    <>
      <div>
        <div className="d-flex">
          <div className="input">
            <h2>Day</h2>
            <input
              type="number"
              value={day}
              onChange={handleDayAndMonthChange}
              name="day"
            />
          </div>
          <div className="input">
            <h2>Month</h2>
            <input
              type="number"
              value={month}
              onChange={handleDayAndMonthChange}
              name="month"
            />
          </div>
          <div className="input">
            <h2>Year</h2>
            <input type="number" />
          </div>
        </div>
        <div>
          <div>
            <h1>years</h1>
            <h1>months</h1>
            <h1>days</h1>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
