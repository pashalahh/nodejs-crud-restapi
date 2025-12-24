import db from "../config/db.js";

// 1. Menampilkan data dari tabel
export const getProduct = (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).json({ message: err });

    res.json(results);
  });
};

// 2. Menyimpan data
export const saveProduct = (req, res) => {
  const { category_id, name, price } = req.body;
  db.query(
    "INSERT INTO products (category_id, name, price) VALUES (?, ?, ?)",
    [category_id, name, price],
    (err, results) => {
      if (err) return res.status(500).json({ message: err });

      res.json({ message: "Data berhasil disimpan"});
    }
  );
};

// 3. Menampilkan data berdasarkan id
export const showProductById = (req, res) => {
  const { id } = req.params;
  db.query(
    "SELECT * FROM products WHERE id= ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ message: err });
    
        if (results.length === 0) {
          return res.status(404).json({ message: "Produk tidak ditemukan" });
        }

      res.json(results[0]);
    }
  );
};

// 4. Mengupdate data berdasarkan id
export const updateProductById = (req, res) => {
  const { id } = req.params;
  const { category_id, name, price } = req.body;
  db.query(
    "UPDATE products SET category_id=?, name=?, price=? WHERE id=?",
    [category_id, name, price, id],
    (err, results) => {
      if (err) return res.status(500).json({ message: err });

      res.json({ message: "Data berhasil diupdate"});
    }
  );
};

// 5. Menghapus data berdasarkan id
export const deleteProductById = (req, res) => {
  const { id } = req.params;
  db.query(
    "DELETE FROM products WHERE id=?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ message: err });

      res.json({ message: "Data berhasil dihapus"});
    }
  );
};