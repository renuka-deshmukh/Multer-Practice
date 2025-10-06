const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const app = express();
const port = 7000;


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

// File upload route
app.post('/upload', upload.single('myfile'), (req, res) => {
  res.send({
    msg: 'File uploaded successfully!',
    file: req.file,
  });
});


app.get('/download/:filename', (req, res) => {
  const filePath = path.join(__dirname, 'uploads', req.params.filename);

  if (fs.existsSync(filePath)) {
    res.download(filePath);
  } else {
    res.status(404).send({ msg: 'File not found' });
  }
});

app.get('/getAll', (req, res) => {
  const folderPath = path.join(__dirname, 'uploads');

  fs.readdir(folderPath, (err, files) => {
    if (err) {
      return res.status(500).send({ msg: 'Error reading files', error: err });
    }

    // Build full URLs for easy frontend access
    const fileList = files.map((file) => ({
      filename: file,
      url: `http://localhost:${port}/uploads/${file}`,
    }));

    res.send({
      msg: 'All uploaded files fetched successfully!',
      files: fileList,
    });
  });
});




app.get('/', (req, res) => res.send('Hello World!'));

app.listen(port, () =>
  console.log(`Server is running on ${port}`)
);
