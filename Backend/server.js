const express = require("express"); 
const cors = require("cors"); 
const db = require("./db");
const app = express(); 

app.listen(3000, () => {
    console.log ("Server is running on this port http://localhost:3000"); 
}); 

app.use(cors()); 

app.use(express.json());

app.get("/books", (req, res) => {

  const sql = "SELECT * FROM books";

  db.query(sql, (error, result) => {

    if (error) {
      return res.status(500).json({
        message: "Error getting books"
      });
    }

    res.json(result);
  });

});


app.post("/books", (req, res) => {

  const { name } = req.body;

  const sql = "INSERT INTO books (name) VALUES (?)";

  db.query(sql, [name], (error, result) => {

    if (error) {
      return res.status(500).json({
        message: "Error adding book"
      });
    }

    res.json({
      message: "Book added successfully",
      id: result.insertId
    });
  });

});


app.delete("/books/:id", (req, res) => {

  const id = req.params.id;

  const sql = "DELETE FROM books WHERE id = ?";

  db.query(sql, [id], (error, result) => {

    if (error) {
      return res.status(500).json({
        message: "Error deleting book"
      });
    }

    res.json({
      message: "Book deleted successfully"
    });
  });

});

app.put("/books/:id/done", (req, res) => {

  const id = req.params.id;

  const sql = `
    UPDATE books
    SET done = NOT done
    WHERE id = ?
  `;

  db.query(sql, [id], (error, result) => {

    if (error) {
      return res.status(500).json({
        message: "Error updating book"
      });
    }

    res.json({
      message: "Book status updated"
    });
  });

});


app.put("/books/:id/favourite", (req, res) => {

  const id = req.params.id;

  const sql = `
    UPDATE books
    SET favourite = NOT favourite
    WHERE id = ?
  `;

  db.query(sql, [id], (error, result) => {

    if (error) {
      return res.status(500).json({
        message: "Error updating favourite"
      });
    }

    res.json({
      message: "Favourite status updated"
    });
  });

});
