const express = require('express');
const app = express();

app.use(express.json());
const  data = [
    {id:1, name:'sara', age: 20},
    {id:2, name:'mohamed', age: 25},
    {id:3, name:'yassine', age: 30},
    {id:4, name:'sami', age: 35},
    
]

app.post('/addUser',(req, res)=>{
    const {name,age} = req.body;
    data.push({id:data.length++, name, age});
    res.send({message:'user added successfully', count:data.length})
})

app.get('/user/:id',(req, res)=>{
    const id = parseInt(req.params.id);
    const user = data.find(element => element.id === id);
    if(!user){
      return res.status(404).send({message:'user not found'})
    }
    return res.status(200).send(user);
})

app.get('/',(req, res)=>{
    res.send('hello to my app express')
    })

const PORT = 4700 
app.listen(PORT,()=>{
    console.log(`server is running ...`) 
})