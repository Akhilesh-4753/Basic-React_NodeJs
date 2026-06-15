[Starting base ]

1- folder create ---> file created name as app.js
2- Terminal (ctrl+j) --->

- npm init -y
- npm i nodemon --save-dev
- npm i mongoose
- npm i cors

[App.js]

- const express = require("express");
- const cors = require("cors");
- const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

[package.json]

"scripts": {
"dev": "npx nodemon app.js"
},
