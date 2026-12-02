import { useState, useEffect } from 'react'

function Quotes () {
  const [quotes, setQuotes] = useState([])

  useEffect(() => {
    fetch('https://seussology.info/api/quotes/random/10')
      .then(response => response.json())
      .then(data => setQuotes(data))
  }, [])

  return (
    <div>
      <h2>Quotes</h2>

      {quotes.map(quote => (
        <div className="quote" key={quote.id}>
          <p>{quote.text}</p>
        </div>
      ))}
    </div>
  )
}

export default Quotes