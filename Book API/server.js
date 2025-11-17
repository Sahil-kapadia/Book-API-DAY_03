const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let books=[
    { id:1, title:'Rich Man Poor Man', author:'Man Itself'},
    { id:2, title:'The Mumbai Local Story', author:'Passanger'},
    { id:3, title:'1983', author:'Not Kapil Dev'}
];
let nextId = 4;

app.get('/books',(req,res)=>{
    res.json(books);
});

app.post('/books',(req,res)=>{
    const{title,author}=req.body;

    if(!title || !author){
        return res.status(400).send('Title and author are required!!!');
    }

    const newBook={
        id:nextId++,
        title,
        author
    };

    books.push(newBook);

    res.status(201).json(newBook);
});

const findBook = (id) => books.find(b=> b.id === parseInt(id));

app.put('/books/:id',(req,res)=>{
    const book=findBook(req.params.id);

    if(!book){
        return res.status(404).send('Book Not Found!!!');
    }

    const {title,author}=req.body;

    if(title){
        book.title=title;
    }
    if(author){
        book.author=author;
    }
    res.json(book);
});

app.delete('/books/:id',(req,res)=>{
    const bookId=parseInt(req.params.id);

    const initialLength = books.length;

    books = books.filter(b=> b.id !== bookId);

    if(books.length === initialLength){
        return res.status(404).send('Book not found!!!');
    }

    res.status(204).send();
});

app.listen(port,()=>{
    console.log(`Book API Listening at http://localhost:${port}`);
});