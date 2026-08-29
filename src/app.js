import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

import User from "./models/User.js";
import Book from "./models/Book.js";

// Загружаем переменные из .env
dotenv.config();

const app = express();

const {
  PORT = 3005,
  API_URL = "http://127.0.0.1",
  MONGODB_URI = "mongodb://127.0.0.1:27017/library",
} = process.env;

// Настройка CORS: разрешаем доступ для localhost
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "http://localhost:3005",
    ],
  }),
);

// Чтение JSON в запросах
app.use(express.json());

// Логирование: выводит только точный originalUrl для каждого входящего запроса
app.use(morgan(":url"));

// USER API

app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({
      error: err.message || "Что-то пошло не так при обработке запроса.",
    });
  }
});

app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body);
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user)
      return res.status(404).json({ error: "Пользователь не найден." });
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedUser)
      return res.status(404).json({ error: "Пользователь не найден." });
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser)
      return res.status(404).json({ error: "Пользователь не найден." });
    res.status(200).json(deletedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// BOOK API

app.get("/books", async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/books", async (req, res) => {
  try {
    const newBook = new Book(req.body);
    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/books/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: "Книга не найдена." });
    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/books/:id", async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedBook)
      return res.status(404).json({ error: "Книга не найдена." });
    res.status(200).json(updatedBook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/books/:id", async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook)
      return res.status(404).json({ error: "Книга не найдена." });
    res.status(200).json(deletedBook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ошибка 404
app.use((req, res) => {
  res.status(404).json({ error: "Запрошенный роут не существует." });
});

// Подключение к MongoDB из .env и запуск
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Успешное подключение к MongoDB");

    // Читаем ПОРТ из .env (или ставим 3005 по умолчанию, если в .env пусто)
    const PORT = process.env.PORT || 3005;

    app.listen(PORT, "127.0.0.1", () => {
      console.log(
        `Сервер библиотеки запущен по адресу http://127.0.0.1:${PORT}`,
      );
    });
  })
  .catch((err) => console.error("Ошибка подключения к базе данных:", err));
