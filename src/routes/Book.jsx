import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

function Book () {
  const params = useParams()
  const [book, setBook] = useState(null)

  useEffect(() => {
    fetch(`https://seussology.info/api/books/${params.id}`)
      .then(response => response.json())
      .then(data => setBook(data))
  }, [params.id])

  if (!book) {
    return <p>Loading...</p>
  }

  return (
    <div className="book-details">
      <img src={book.image} alt={book.title} />

      <div>
        <h2>{book.title}</h2>
        <p>{book.description}</p>
      </div>
    </div>
  )
}

export default Book