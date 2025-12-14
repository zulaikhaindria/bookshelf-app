function BookList({ 
  books, 
  filterRating, 
  setFilterRating,
  onEdit, 
  onDelete 
}) {
  const renderStars = (rating) => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={{ color: i <= rating ? '#FFD700' : '#ddd', fontSize: '1.2rem' }}>
          ★
        </span>
      )
    }
    return stars
  }

  const getFilteredBooks = () => {
    let filtered = [...books]
    
    if (filterRating !== 'all') {
      const minRating = parseInt(filterRating)
      filtered = filtered.filter(book => (book.rating || 0) >= minRating)
    }
    
    filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0))
    
    return filtered
  }

  const filteredBooks = getFilteredBooks()

  return (
    <div className="books-container">
      <div className="books-header">
        <h2>Daftar Buku</h2>
        
        <div className="filter-section">
          <label>Filter Rating:</label>
          <select 
            value={filterRating} 
            onChange={(e) => setFilterRating(e.target.value)}
            className="filter-select"
          >
            <option value="all">Semua Rating</option>
            <option value="5">⭐ 5 Bintang</option>
            <option value="4">⭐ 4+ Bintang</option>
            <option value="3">⭐ 3+ Bintang</option>
            <option value="2">⭐ 2+ Bintang</option>
            <option value="1">⭐ 1+ Bintang</option>
          </select>
        </div>
      </div>
      
      {filteredBooks.length === 0 ? (
        <p className="empty-message">
          {books.length === 0 
            ? 'Belum ada buku. Yuk tambah buku pertamamu!'
            : 'Tidak ada buku dengan rating yang dipilih'}
        </p>
      ) : (
        <div className="books-grid">
          {filteredBooks.map((book) => (
            <div key={book.id} className="book-card">
              <div className="book-header">
                <h3>{book.title}</h3>
                <span className={`status-badge ${book.status}`}>
                  {book.status === 'belum' && 'Belum Dibaca'}
                  {book.status === 'sedang' && 'Sedang Dibaca'}
                  {book.status === 'selesai' && 'Sudah Selesai'}
                </span>
              </div>
              
              <p className="book-author">Penulis: {book.author}</p>
              <p className="book-year">Tahun: {book.year}</p>
              
              <div className="book-rating">
                <span className="rating-label">Rating:</span>
                <div className="stars">
                  {renderStars(book.rating || 0)}
                </div>
                <span className="rating-number">({book.rating || 0}/5)</span>
              </div>

              {book.review && (
                <div className="book-review">
                  <p className="review-label">Review:</p>
                  <p className="review-text">{book.review}</p>
                </div>
              )}
              
              <div className="book-actions">
                <button 
                  className="btn-edit"
                  onClick={() => onEdit(book)}
                >
                  Edit
                </button>
                <button 
                  className="btn-delete"
                  onClick={() => onDelete(book.id)}
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default BookList