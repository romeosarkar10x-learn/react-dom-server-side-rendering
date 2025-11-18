const fs = require("fs");

const { renderToString } = require("react-dom/server");
const { default: App } = require("../dist/App.js");

const data = JSON.parse(fs.readFileSync("./app/public/data.json", "utf-8"));

const keys = ["ProductID", "ProductName", "Category", "Price"];

const table = [
    keys,
    ...data.map((row) => {
        return [row[keys[0]], row[keys[1]], row[keys[2]], row[keys[3]]];
    }),
];

console.log(table);
console.log(renderToString(App(table)));

const http = require("http");

http.createServer((req, res) => {
    const url = new URL(req.url);
    console.log(`${req.method} ${url.pathname}`);

    res.setHeader("Server", "Node.js");
    res.statusCode(200);
    res.end("<h1>Hello world</h1>");
});
