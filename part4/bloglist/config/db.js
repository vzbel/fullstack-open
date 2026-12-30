const mongoose = require("mongoose");
const config = require("../utils/config.js");
mongoose.connect(config.MONGODB_URL, { family: 4 });
