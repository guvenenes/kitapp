import React, { useState, useEffect } from "react";

const BookForm = ({ onSubmit, editingBook, onCancelEdit }) => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    year: "",
    genre: "",
  });

  useEffect(() => {
    if (editingBook) {
      setFormData(editingBook);
    }
  }, [editingBook]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author) {
      alert("Kitap adı ve yazar zorunludur!");
      return;
    }
    onSubmit(formData);
    setFormData({ title: "", author: "", year: "", genre: "" });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        {editingBook ? "✏️ Kitap Güncelle" : "➕ Yeni Kitap Ekle"}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2">Kitap Adı *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Örn: Suç ve Ceza"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Yazar *</label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Örn: Fyodor Dostoyevski"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Yayın Yılı</label>
            <input
              type="text"
              name="year"
              value={formData.year}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Örn: 1866"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Tür / Genre</label>
            <input
              type="text"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Örn: Roman, Bilim Kurgu, Klasik"
            />
          </div>
        </div>
        <div className="flex gap-3 mt-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {editingBook ? "Güncelle" : "Ekle"}
          </button>
          {editingBook && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition"
            >
              İptal
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default BookForm;
