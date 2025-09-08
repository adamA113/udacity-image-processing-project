## Image Processing Project

## Overview
This project uses Sharp (third party library) for processing and converting large images to a smaller web-friendly images of varying dimentions. 

## Run the project
To run this project on your local machine:
* Make a forked repo.

* Clone it on your local machine using the following command:
```
git clone <the url of your forked repo>
```
* cd into the cloned files.

* Then type to install all the required dependencies:
```
$ npm install
```
* Then the following command to run the server:
```
$ npm start
```
* open a new window in your browser and type:

```
http://localhost:3001/
```

## Project Routes:
```
* /image-processing/resize?name={image-name}&width={image-width}&height={image-height}
```

## Other commands:
* Type the following to create a build of the files:

```
$ npm run build
```

* Type the following to run the test cases:

```
$ npm test
```

* Type the following to run Prettier:
```
$ npm run format
```

* Type the following to runs ESLint:
```
$ npm run lint
```

License
---

MIT