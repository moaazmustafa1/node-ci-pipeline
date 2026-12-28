const express = require('express')
const app = express()
const port = 8080

app.get('/', (req, res) => {
  res.send('Hello from devops!')
})

if (require.main === module) {
  app.listen(8000);
}
module.exports = app;