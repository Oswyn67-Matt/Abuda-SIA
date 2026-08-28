// Package imports
const express = require('express');

// Server setup
const server = express();
const port = 3000;
const hostname = "192.168.2.43";
server.listen(port, hostname, () => {
  console.log(`Server is running: ${hostname}:${port}`)
});

