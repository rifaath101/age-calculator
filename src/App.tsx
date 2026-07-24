import "./App.css"
import { useState } from "react"

function App() {
  const [day, setDay] = useState("")
  const [dayError, setDayError] = useState(false)
  const [month, setMonth] = useState("")
  const [monthError, setMonthError] = useState(false)
  const [year, setYear] = useState("")
  const [yearError, setYearError] = useState(false)

  type ageInfo = {
    ageInYears: number
    ageInMonths: number
    ageInDays: number
  }

  function calculateAge(): ageInfo | null {
    if (dayError || monthError || yearError) return null
    if (day === "" || month === "" || year === "") return null

    const today = new Date()
    const birthDate = new Date(`${year}-${month}-${day}`)
    const dayNumber = Number(day)

    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDifference = today.getMonth() - birthDate.getMonth()

    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--
    }

    let months = monthDifference
    if (today.getDate() < dayNumber) months--
    if (months < 0) months += 12

    const lastDate = new Date(today.getFullYear(), today.getMonth(), dayNumber)
    if (lastDate > today) {
      lastDate.setMonth(lastDate.getMonth() - 1)
    }

    const diff = today.getTime() - lastDate.getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    return {
      ageInYears: age,
      ageInMonths: months,
      ageInDays: days,
    }
  }

  const age = calculateAge()
  const hasResult = age !== null

  const handleDayValueChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    if (e.target.value.length > 2) {
      e.target.value = e.target.value.slice(0, 2)
    }

    setDay(e.target.value)

    const dayInNumber = Number(e.target.value)

    if (dayInNumber > 31 || dayInNumber === 0) {
      setDayError(true)
      return
    }

    setDayError(false)
  }

  const handleMonthValueChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    if (e.target.value.length > 2) {
      e.target.value = e.target.value.slice(0, 2)
    }

    setMonth(e.target.value)

    const monthInNumber = Number(e.target.value)

    if (monthInNumber > 12 || monthInNumber === 0) {
      setMonthError(true)
      return
    }

    setMonthError(false)
  }

  const handleYearValueChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    if (e.target.value.length > 4) {
      e.target.value = e.target.value.slice(0, 4)
    }

    setYear(e.target.value)

    const yearInNumber = Number(e.target.value)

    if (yearInNumber > 2026 || yearInNumber === 0 || yearInNumber < 1960) {
      setYearError(true)
      return
    }

    setYearError(false)
  }

  return (
    <main className="app">
      <div className="card">
        <header className="card__header">
          <h1 className="card__title">Age Calculator</h1>
          <p className="card__subtitle">
            Enter your date of birth to see your exact age
          </p>
        </header>

        <form className="date-form" onSubmit={(e) => e.preventDefault()}>
          <div className="date-inputs">
            <div className={`field ${dayError ? "field--error" : ""}`}>
              <label className="field__label" htmlFor="day">
                Day
              </label>
              <input
                id="day"
                className="field__input"
                type="number"
                inputMode="numeric"
                placeholder="DD"
                value={day}
                onChange={handleDayValueChange}
                name="day"
                aria-invalid={dayError}
              />
              <span className="field__error" role="alert">
                {dayError ? "Must be a valid day" : ""}
              </span>
            </div>

            <div className={`field ${monthError ? "field--error" : ""}`}>
              <label className="field__label" htmlFor="month">
                Month
              </label>
              <input
                id="month"
                className="field__input"
                type="number"
                inputMode="numeric"
                placeholder="MM"
                value={month}
                onChange={handleMonthValueChange}
                name="month"
                aria-invalid={monthError}
              />
              <span className="field__error" role="alert">
                {monthError ? "Must be a valid month" : ""}
              </span>
            </div>

            <div className={`field ${yearError ? "field--error" : ""}`}>
              <label className="field__label" htmlFor="year">
                Year
              </label>
              <input
                id="year"
                className="field__input"
                type="number"
                inputMode="numeric"
                placeholder="YYYY"
                value={year}
                onChange={handleYearValueChange}
                name="year"
                aria-invalid={yearError}
              />
              <span className="field__error" role="alert">
                {yearError ? "Must be a valid year" : ""}
              </span>
            </div>
          </div>
        </form>

        <div className="divider" aria-hidden="true">
          <span className="divider__line" />
          <span className="divider__icon">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </span>
          <span className="divider__line" />
        </div>

        <section
          className={`results ${hasResult ? "" : "results--empty"}`}
          aria-live="polite"
          aria-label="Age result"
        >
          <div className="result-row">
            <span
              className={`result-value ${hasResult ? "" : "result-value--placeholder"}`}
            >
              {hasResult ? age.ageInYears : "--"}
            </span>
            <span className="result-label">years</span>
          </div>
          <div className="result-row">
            <span
              className={`result-value ${hasResult ? "" : "result-value--placeholder"}`}
            >
              {hasResult ? age.ageInMonths : "--"}
            </span>
            <span className="result-label">months</span>
          </div>
          <div className="result-row">
            <span
              className={`result-value ${hasResult ? "" : "result-value--placeholder"}`}
            >
              {hasResult ? age.ageInDays : "--"}
            </span>
            <span className="result-label">days</span>
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
