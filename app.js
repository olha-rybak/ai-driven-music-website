var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');


var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send(
    { message: "Hello from the backend" }
  )
})

let curID = 1
const dishes = []

function getAllDishes() {

  return dishes
}

function getDishById(id) {

  return dishes.find(dish => dish.id == id)
}

function createNewDish(dish) {
  dish.id = curID++
  dishes.push(dish)
  return dish
}

function updateDish(id, dish) {
  const index = dishes.findIndex(e => e.id == id)
  console.log(index)
  if (index === -1) {
    return null;
  }
  dish.id = id
  dish.lastModified = new Date()
  dishes[index] = dish;
  return dish;
}

function deleteDish(id) {
  const index = dishes.findIndex(dish => dish.id == id);
  if (index === -1) {
    return false;
  }
  dishes.splice(index, 1);
  return true; 
}

app.get("/api/dishes", (req, res) => {
  res.json({ dishes: getAllDishes() })
})



app.get("/api/dish", (req, res) => {

  const id = req.query["id"]

  if (!id) {

    res.status(400).json({ error: "Request must contain an ID query parameter" })
    return
  }


  const dish = getDishById(id)
  if (!dish) {
    res.status(404).send()
    return
  }
  res.json(dish)
})

app.get("/api/dish/:id", (req, res) => {

  const id = req.params["id"]


  const dish = getDishById(id)
  if (!dish) {
    res.status(404).send()
    return
  }
  res.json(dish)
})

app.post("/api/dish", (req, res) => {
  const newDish = req.body

  const newDishWithId = createNewDish(newDish)

  res.status(201).json(newDishWithId)
})

app.put("/api/dish/:id", (req, res) => {
  const dish = req.body

  const id = req.params["id"]

  const updatedDish = updateDish(id, dish)

  if (!updatedDish) {
    res.status(404).send()
    return
  }

  res.status(200).json(updatedDish)
})

app.delete("/api/dish/:id", (req, res) => {
  const id = req.params.id

  if (!id) {
    res.status(400).send()
    return
  }

  const success = deleteDish(id)

  if (success) {
    res.status(204).send()
  } else {
    res.status(404).json({ kind: "Error", message: "Deletion not successful", id: id })
  }
})

module.exports = app;
