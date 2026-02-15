import React from "react";

const BookItem = ({ book, onEdit, onDelete }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition relative">
      {/* API Badge */}
      {book.fromApi && (
        <span className="absolute top-2 right-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
          API
        </span>
      )}

      <h3 className="text-xl font-bold text-gray-800 mb-2 pr-12">
        {book.title}
      </h3>
      <p className="text-gray-600 mb-1">
        <span className="font-semibold">Yazar:</span> {book.author}
      </p>
      {book.year && (
        <p className="text-gray-600 mb-1">
          <span className="font-semibold">Yıl:</span> {book.year}
        </p>
      )}
      {book.genre && (
        <p className="text-gray-600 mb-3">
          <span className="font-semibold">Tür:</span> {book.genre}
        </p>
      )}
      <div className="flex gap-2 mt-4">
        <button
          onClick={() => onEdit(book)}
          className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
        >
          Düzenle
        </button>
        <button
          onClick={() => onDelete(book.id)}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Sil
        </button>
      </div>
    </div>
  );
};

export default BookItem;
