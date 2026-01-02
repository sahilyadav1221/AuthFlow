require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const routes = require('./routes');
const swagger = require('./swagger');
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();
app.use(
	cors({
		origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
		credentials: true
	})
);
app.use(express.json());
app.use(morgan('dev'));
app.use(cookieParser());

app.use('/api/v1', routes);
app.use('/api-docs', swagger);

app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
