import express from 'express';
import cors from 'cors';
import router from './routes/index';

const app = express();
const port = 3001;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors());

app.use('/', router);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

export default app;
