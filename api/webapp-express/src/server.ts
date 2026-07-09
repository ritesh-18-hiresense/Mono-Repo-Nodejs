import express from 'express';
import { getEmail } from './user.controller.js';

const app = express();

app.get('/user/getemail', getEmail);

app.listen(3002, () => {
    console.log('webapp-express listening on port 3002');
});
