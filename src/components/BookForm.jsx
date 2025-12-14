function BookForm({ 
  title, setTitle,
  author, setAuthor,
  year, setYear,
  status, setStatus,
  rating, setRating,
  review, setReview,
  isEditing,
  onSubmit,
  onCancel
}) {
  const renderStarPicker = () => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          onClick={() => setRating(i)}
          style={{
            color: i <= rating ? '#FFD700' : '#ddd',
            fontSize: '2rem',
            cursor: 'pointer',
            transition: 'color 0.2s'
          }}
        >
          ★
        </span>
      )
    }
    return stars
  }

  return (
    <div className="form-container">
      <h2>{isEditing ? 'Edit Buku' : 'Tambah Buku Baru'}</h2>
      
      <input
        type="text"
        placeholder="Judul Buku"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Penulis"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <input
        type="number"
        placeholder="Tahun Terbit"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />

      <select 
        value={status} 
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="belum">Belum Dibaca</option>
        <option value="sedang">Sedang Dibaca</option>
        <option value="selesai">Sudah Selesai</option>
      </select>

      <div className="rating-section">
        <label>Rating Buku:</label>
        <div className="star-picker">
          {renderStarPicker()}
        </div>
      </div>

      <textarea
        placeholder="Review atau catatan tentang buku ini (opsional)"
        value={review}
        onChange={(e) => setReview(e.target.value)}
        rows="4"
      />

      {isEditing ? (
        <div className="edit-buttons">
          <button onClick={onSubmit} className="btn-update">
            Update Buku
          </button>
          <button onClick={onCancel} className="btn-cancel">
            Batal
          </button>
        </div>
      ) : (
        <button onClick={onSubmit}>Tambah Buku</button>
      )}
    </div>
  )
}

export default BookForm