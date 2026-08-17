import {useState, useEffect} from "react"; 
import "./App.css"; 

function App() { 

  const[book, setbook] = useState(""); 

  const[books, setbooks] = useState([]); 



  const getBooks = () => {

  fetch("http://localhost:3000/books")

    .then((response) => response.json())

    .then((data) => {
      setbooks(data);
    })

    .catch((error) => {
      console.log(error);
    });

}; 


useEffect(() => {
  getBooks();
}, []);
  


  const handle = (e) => {
    e.preventDefault(); 

    if(book.trim() === "") {
      return; 
    }

    fetch("http://localhost:3000/books", {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      name: book
    })

  })

    .then((response) => response.json())

    .then(() => {

      setbook("");

      getBooks();

    })

    .catch((error) => {
      console.log(error);
    });

};

  const deleteBook = (id) => {

  fetch(`http://localhost:3000/books/${id}`, {
    method: "DELETE"
  })

    .then((response) => response.json())

    .then(() => {
      getBooks();
    })

    .catch((error) => {
      console.log(error);
    });

};



  const favouriteBook = (id) => {

  fetch(`http://localhost:3000/books/${id}/favourite`, {
    method: "PUT"
  })

    .then((response) => response.json())

    .then(() => {
      getBooks();
    })

    .catch((error) => {
      console.log(error);
    });

};



  const doneBook = (id) => {

  fetch(`http://localhost:3000/books/${id}/done`, {
    method: "PUT"
  })

    .then((response) => response.json())

    .then(() => {
      getBooks();
    })

    .catch((error) => {
      console.log(error);
    });

};

  return ( 
    <div> 

    <h1>My BookShelf</h1>

    <form onSubmit={handle}> 
    <input type = "text"
    placeholder = "Enter Book Name" 
    value = {book} 
    onChange = {(e) => setbook(e.target.value)} /> 

    <button type = "submit"> Add Book </button>
    
    </form> 

    <hr/> 

    <h2>My Book Collection</h2> 

    {books.length === 0 ? (
    <p>No Books Added Yet</p>) : (
    <ul> 
    {books.map((book)=>{ 
      return (
      <li key = {book.id}> 

      <button onClick={() => favouriteBook(book.id)}>
      {book.favourite ? "⭐️" : "⭐︎"}
      </button>

      <span
      style = {{textDecoration : book.done ? "line-through" : "none",}}>
      {book.name}</span>

      <button onClick = {() => doneBook(book.id)}> 
        {book.done ? "Undo" : "Done"} </button> 

      <button onClick = {() => deleteBook(book.id)}>
        Delete </button> 

      </li>
    
  ); 

    }) } 
    </ul> 
  ) } 

    </div> 
  ); 

}  

export default App; 
