import React, { useState, useEffect } from "react";
import BookForm from "../Components/BookForm";
import BookList from "../Components/BookList";

const HomePage = () => {
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    fromApi: 0,
    fromLocal: 0,
  });

  // API'den kitapları getir
  const fetchBooksFromAPI = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://openlibrary.org/subjects/science_fiction.json?limit=10",
      );
      const data = await response.json();

      const formattedBooks = data.works.slice(0, 10).map((book, index) => ({
        id: `api-${index}-${Date.now()}`,
        title: book.title,
        author: book.authors?.[0]?.name || "Bilinmeyen Yazar",
        year: book.first_publish_year || "",
        genre: "Science Fiction",
        fromApi: true,
      }));

      return formattedBooks;
    } catch (error) {
      console.error("API hatası:", error);
      // Hata durumunda örnek kitaplar
      return [
        {
          id: 1,
          title: "Suç ve Ceza",
          author: "Fyodor Dostoyevski",
          year: "1866",
          genre: "Klasik",
          fromApi: true,
        },
        {
          id: 2,
          title: "1984",
          author: "George Orwell",
          year: "1949",
          genre: "Distopya",
          fromApi: true,
        },
        {
          id: 3,
          title: "Hayvan Çiftliği",
          author: "George Orwell",
          year: "1945",
          genre: "Siyasi",
          fromApi: true,
        },
        {
          id: 4,
          title: "Simyacı",
          author: "Paulo Coelho",
          year: "1988",
          genre: "Felsefe",
          fromApi: true,
        },
        {
          id: 5,
          title: "Küçük Prens",
          author: "Antoine de Saint-Exupéry",
          year: "1943",
          genre: "Çocuk",
          fromApi: true,
        },
        {
          id: 6,
          title: "Savaş ve Barış",
          author: "Lev Tolstoy",
          year: "1869",
          genre: "Klasik",
          fromApi: true,
        },
        {
          id: 7,
          title: "Yüzüklerin Efendisi",
          author: "J.R.R. Tolkien",
          year: "1954",
          genre: "Fantastik",
          fromApi: true,
        },
        {
          id: 8,
          title: "Harry Potter",
          author: "J.K. Rowling",
          year: "1997",
          genre: "Fantastik",
          fromApi: true,
        },
        {
          id: 9,
          title: "Cesur Yeni Dünya",
          author: "Aldous Huxley",
          year: "1932",
          genre: "Distopya",
          fromApi: true,
        },
        {
          id: 10,
          title: "Fahrenheit 451",
          author: "Ray Bradbury",
          year: "1953",
          genre: "Distopya",
          fromApi: true,
        },
      ];
    } finally {
      setLoading(false);
    }
  };

  // İlk yükleme
  useEffect(() => {
    const initializeBooks = async () => {
      const savedBooks = localStorage.getItem("books");

      if (savedBooks) {
        // LocalStorage'da veri varsa onu kullan
        setBooks(JSON.parse(savedBooks));
        setLoading(false);
      } else {
        // LocalStorage boşsa API'den getir
        const apiBooks = await fetchBooksFromAPI();
        setBooks(apiBooks);
        localStorage.setItem("books", JSON.stringify(apiBooks));
      }
    };

    initializeBooks();
  }, []);

  // İstatistikleri güncelle
  useEffect(() => {
    const apiBooks = books.filter((book) => book.fromApi).length;
    const localBooks = books.filter((book) => !book.fromApi).length;

    setStats({
      total: books.length,
      fromApi: apiBooks,
      fromLocal: localBooks,
    });
  }, [books]);

  // LocalStorage'a kaydet
  useEffect(() => {
    if (books.length > 0) {
      localStorage.setItem("books", JSON.stringify(books));
    }
  }, [books]);

  // RESET İŞLEMİ - API'den yeniden yükle
  const handleReset = async () => {
    if (
      window.confirm(
        "Tüm değişiklikler silinecek ve API'den yeni kitaplar yüklenecek. Emin misiniz?",
      )
    ) {
      localStorage.removeItem("books");
      const apiBooks = await fetchBooksFromAPI();
      setBooks(apiBooks);
      setEditingBook(null);
      localStorage.setItem("books", JSON.stringify(apiBooks));
    }
  };

  // EKLEME İŞLEMİ
  const handleAddBook = (bookData) => {
    if (editingBook) {
      // GÜNCELLEME İŞLEMİ
      setBooks(
        books.map((book) =>
          book.id === editingBook.id
            ? { ...bookData, id: editingBook.id, fromApi: editingBook.fromApi }
            : book,
        ),
      );
      setEditingBook(null);
    } else {
      const newBook = {
        ...bookData,
        id: `local-${Date.now()}`,
        fromApi: false,
      };
      setBooks([...books, newBook]);
    }
  };

  // DÜZENLEME İŞLEMİ
  const handleEditBook = (book) => {
    setEditingBook(book);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // SİLME İŞLEMİ
  const handleDeleteBook = (id) => {
    if (window.confirm("Bu kitabı silmek istediğinize emin misiniz?")) {
      setBooks(books.filter((book) => book.id !== id));
    }
  };

  const handleCancelEdit = () => {
    setEditingBook(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-700">Kitaplar yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            📚 Kitap Yönetim Sistemi
          </h1>
          <p className="text-gray-600">
            Kitaplarınızı ekleyin, düzenleyin ve yönetin
          </p>
        </header>

        {/* İSTATİSTİKLER */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <h3 className="text-4xl font-bold text-blue-600 mb-2">
              {stats.total}
            </h3>
            <p className="text-gray-600">Toplam Kitap</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <h3 className="text-4xl font-bold text-green-600 mb-2">
              {stats.fromApi}
            </h3>
            <p className="text-gray-600">API'den Gelen</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <h3 className="text-4xl font-bold text-purple-600 mb-2">
              {stats.fromLocal}
            </h3>
            <p className="text-gray-600">Lokal Eklenen</p>
          </div>
        </div>

        {/* RESET BUTONU */}
        <div className="flex justify-center mb-6">
          <button
            onClick={handleReset}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition shadow-md flex items-center gap-2"
          >
            <span>🔄</span>
            API'den Yenile (LocalStorage Sıfırla)
          </button>
        </div>

        <BookForm
          onSubmit={handleAddBook}
          editingBook={editingBook}
          onCancelEdit={handleCancelEdit}
        />

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            Kitap Listesi
          </h2>
          <BookList
            books={books}
            onEdit={handleEditBook}
            onDelete={handleDeleteBook}
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
