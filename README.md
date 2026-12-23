# 💬 Basic Chat App

A simple web app to create, view, edit and delete chat messages. It was built to practise CRUD operations using Node.js, Express, MongoDB and EJS.

## ✨ Features

- View all chats with sender, receiver, time and date
- Create a new chat
- Edit a message
- Delete a chat
- Message limit of 50 characters
- WhatsApp-style design

## 🛠️ Tech stack

| Part      | Technology        |
|-----------|-------------------|
| Runtime   | Node.js           |
| Server    | Express           |
| Database  | MongoDB, Mongoose |
| Templates | EJS               |
| Styling   | CSS               |

## 📋 Requirements

- [Node.js](https://nodejs.org)
- [MongoDB](https://www.mongodb.com/try/download/community) running on your computer

## 🚀 How to run

1. Clone the project

   ```bash
   git clone https://github.com/prabhanjan9307/BASIC-CREATING-CHAT.git
   cd BASIC-CREATING-CHAT
   ```

2. Install the packages

   ```bash
   npm install
   ```

3. Add sample chats (run once, then press `Ctrl + C` after `CD` appears)

   ```bash
   node init.js
   ```

4. Start the server

   ```bash
   node index.js
   ```

5. Open http://localhost:8080/chats in your browser

## 🗺️ Routes

| Method | Route             | Purpose        |
|--------|-------------------|----------------|
| GET    | `/chats`          | Show all chats |
| GET    | `/chats/new`      | New chat form  |
| POST   | `/chats`          | Create a chat  |
| GET    | `/chats/:id/edit` | Edit form      |
| PUT    | `/chats/:id`      | Update a chat  |
| DELETE | `/chats/:id`      | Delete a chat  |

## 📁 Folder structure

```
BASIC-CREATING-CHAT/
├── models/
│   └── chat.js
├── public/
│   └── style.css
├── views/
│   ├── index.ejs
│   ├── new.ejs
│   └── edit.ejs
├── index.js
├── init.js
└── package.json
```

## 🧾 Chat data

| Field        | Type   | Rule                  |
|--------------|--------|-----------------------|
| `from`       | String | Required              |
| `to`         | String | Required              |
| `msg`        | String | Maximum 50 characters |
| `created_at` | Date   | Required              |
