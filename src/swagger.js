const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const express = require('express');

const app = express();

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'AuthFlow API',
      version: '1.0.0'
    },
    servers: [{ url: 'http://localhost:4000/api/v1' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
};

const specs = swaggerJSDoc(options);
app.use('/', swaggerUi.serve, swaggerUi.setup(specs));

module.exports = app;
