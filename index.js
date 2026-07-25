const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const { connectToMongoDb } = require("./DBconnection");
const { checkForAuth, restrictTo } = require("./middlewares/auth");

const URL = require("./models/url");


const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");


const app = express();
const port = 8001;

// DB Connection
connectToMongoDb("mongodb://localhost:27017/short-url")
    .then(() => console.log("MongoDb connected"));


    app.set("view engine", "ejs");
    app.set("views", path.resolve("./views"));


// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuth);


// Routes
app.use("/", staticRoute);
app.use("/url", restrictTo(["USER", "ADMIN"]), urlRoute);
app.use("/user", userRoute);


app.get("/:shortId", async (req, res) => {
    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now(),
                },
            },
        },
        { returnDocument: "after" }
    );

    if (!entry) {
        return res.status(404).send("Short URL not found");
    }

    res.redirect(entry.redirectUrl);
});

app.listen(port, () =>
    console.log(`Server started at PORT: ${port}`)
);