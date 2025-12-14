import { useState, useEffect } from 'react'
import BookForm from './components/BookForm'
import BookList from './components/BookList'
import './App.css'

function App() {
  // State untuk nyimpen semua buku
  const [books, setBooks] = useState([])
  
  // State untuk form input
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [year, setYear] = useState('')
  const [status, setStatus] = useState('belum')
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState('')

  // State untuk mode edit
  const [isEditing, setIsEditing] = useState(false)
  const [editingId, setEditingId] = useState(null)

  // State untuk filter
  const [filterRating, setFilterRating] = useState('all')

  // State untuk track apakah sudah load pertama kali
  const [isFirstLoad, setIsFirstLoad] = useState(true)

  // useEffect untuk LOAD data dari localStorage saat pertama kali
  useEffect(() => {
    console.log('[LOAD] Component mounted')
    
    try {
      const savedBooks = localStorage.getItem('bookshelf')
      console.log('[LOAD] Raw data dari localStorage:', savedBooks)
      
      if (savedBooks && savedBooks !== 'undefined' && savedBooks !== 'null') {
        const parsed = JSON.parse(savedBooks)
        console.log('[LOAD] Data parsed:', parsed)
        
        if (Array.isArray(parsed)) {
          console.log('[LOAD] Setting books dengan', parsed.length, 'buku')
          setBooks(parsed)
        } else {
          console.log('[LOAD] Data bukan array')
        }
      } else {
        console.log('[LOAD] Tidak ada data valid di localStorage')
      }
    } catch (error) {
      console.error('[LOAD] Error:', error)
    }
    
    setIsFirstLoad(false)
  }, [])

  // useEffect untuk SIMPAN data ke localStorage setiap kali books berubah
  useEffect(() => {
    // Skip save saat first load untuk menghindari overwrite
    if (isFirstLoad) {
      console.log('[SAVE] First load, skip save')
      return
    }
    
    console.log('[SAVE] Effect triggered, books:', books)
    
    try {
      const jsonString = JSON.stringify(books)
      console.log('[SAVE] Saving to localStorage:', jsonString)
      localStorage.setItem('bookshelf', jsonString)
      
      // Verifikasi
      const verify = localStorage.getItem('bookshelf')
      console.log('[SAVE] Verified saved data:', verify)
    } catch (error) {
      console.error('[SAVE] Error:', error)
    }
  }, [books, isFirstLoad])

  // FUNGSI TAMBAH BUKU
  const handleAddBook = () => {
    if (title === '' || author === '' || year === '') {
      alert('Judul, Penulis, dan Tahun harus diisi!')
      return
    }

    const newBook = {
      id: Date.now(),
      title: title,
      author: author,
      year: year,
      status: status,
      rating: rating,
      review: review
    }

    console.log('[ADD] Menambah buku baru:', newBook)
    setBooks([...books, newBook])

    setTitle('')
    setAuthor('')
    setYear('')
    setStatus('belum')
    setRating(0)
    setReview('')

    alert('Buku berhasil ditambahkan!')
  }

  // FUNGSI HAPUS BUKU
  const handleDeleteBook = (bookId) => {
    const confirmDelete = window.confirm('Yakin mau hapus buku ini?')
    
    if (confirmDelete) {
      console.log('[DELETE] Menghapus buku ID:', bookId)
      const filteredBooks = books.filter((book) => book.id !== bookId)
      setBooks(filteredBooks)
      alert('Buku berhasil dihapus!')
    }
  }

  // FUNGSI MASUK MODE EDIT
  const handleEditBook = (book) => {
    console.log('[EDIT] Edit mode untuk buku:', book)
    setTitle(book.title)
    setAuthor(book.author)
    setYear(book.year)
    setStatus(book.status)
    setRating(book.rating || 0)
    setReview(book.review || '')

    setIsEditing(true)
    setEditingId(book.id)

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // FUNGSI UPDATE BUKU
  const handleUpdateBook = () => {
    if (title === '' || author === '' || year === '') {
      alert('Judul, Penulis, dan Tahun harus diisi!')
      return
    }

    console.log('[UPDATE] Mengupdate buku ID:', editingId)
    const updatedBooks = books.map((book) => {
      if (book.id === editingId) {
        return {
          id: book.id,
          title: title,
          author: author,
          year: year,
          status: status,
          rating: rating,
          review: review
        }
      } else {
        return book
      }
    })

    setBooks(updatedBooks)

    setTitle('')
    setAuthor('')
    setYear('')
    setStatus('belum')
    setRating(0)
    setReview('')
    setIsEditing(false)
    setEditingId(null)

    alert('Buku berhasil diupdate!')
  }

  // FUNGSI BATAL EDIT
  const handleCancelEdit = () => {
    console.log('[CANCEL] Batal edit')
    setTitle('')
    setAuthor('')
    setYear('')
    setStatus('belum')
    setRating(0)
    setReview('')
    setIsEditing(false)
    setEditingId(null)
  }

  return (
    <div className="App">
      <h1>📚 My Bookshelf</h1>
      <p>Total buku: {books.length} buku</p>

      <BookForm
        title={title}
        setTitle={setTitle}
        author={author}
        setAuthor={setAuthor}
        year={year}
        setYear={setYear}
        status={status}
        setStatus={setStatus}
        rating={rating}
        setRating={setRating}
        review={review}
        setReview={setReview}
        isEditing={isEditing}
        onSubmit={isEditing ? handleUpdateBook : handleAddBook}
        onCancel={handleCancelEdit}
      />

      <BookList
        books={books}
        filterRating={filterRating}
        setFilterRating={setFilterRating}
        onEdit={handleEditBook}
        onDelete={handleDeleteBook}
      />
    </div>
  )
}

export default App