import db from "../config/db.js";

// 1. Menampilkan data dari tabel
export const getcategories = (req, res) => {
  db.query("SELECT * FROM categories", (err, results) => {
    if (err) return res.status(500).json({ message: err });

    res.json(results);
  });
};

// 2. Menyimpan data 
export const savecategorie = (req, res) => {
  const { name } = req.body;
  db.query(
    "INSERT INTO categories (name) VALUES (?)",
    [name],
    (err, results) => {
      if (err) return res.status(500).json({ message: err });

      res.json({ message: "Data berhasil disimpan"});
    }
  );
};

// 3. Menampilkan data berdasarkan id 
export const showcategorieById = (req, res) => {
  const { id } = req.params;
  db.query(
    "SELECT * FROM categories WHERE id= ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ message: err });
    
        if (results.length === 0) {
          return res.status(404).json({ message: "Kategori tidak ditemukan" });
        }

      res.json(results[0]);
    }
  );
};

// 4. Mengupdate data berdasarkan id
export const updatecategorieById = (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  db.query(
    "UPDATE categories SET name=? WHERE id=?",
    [name, id],
    (err, results) => {
      if (err) return res.status(500).json({ message: err });

      res.json({ message: "Data berhasil diupdate"});
    }
  );
};

// 5. Menghapus data berdasarkan id 
export const deletecategorieById = (req, res) => {
  const { id } = req.params;
  db.query(
    "DELETE FROM categories WHERE id=?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ message: err });

      res.json({ message: "Data berhasil dihapus"});
    }
  );
};