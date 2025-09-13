const path = require("path");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

exports.swagger = (app) => {
  const options = {
    definition: {
      openapi: "3.0.0",
      info: {
        title: "Mas.POS API",
        description:
          "API untuk aplikasi kasir PT Warung Madura (Auth, Users, Categories, Products, Transactions)",
        version: "1.0.0",
      },
      servers: [
        { url: process.env.SWAGGER_PREFIX || "/api" },
      ],
      components: {
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            bearerFormat: "JWT",
          },
        },
        schemas: {
          User: {
            type: "object",
            properties: {
              id: { type: "integer" },
              name: { type: "string" },
              email: { type: "string" },
              created_at: { type: "string", format: "date-time" },
              updated_at: { type: "string", format: "date-time" },
            },
          },
          Category: {
            type: "object",
            properties: {
              id: { type: "integer" },
              name: { type: "string" },
              created_at: { type: "string", format: "date-time" },
              updated_at: { type: "string", format: "date-time" },
            },
          },
          Product: {
            type: "object",
            properties: {
              id: { type: "integer" },
              category_id: { type: "integer" },
              name: { type: "string" },
              price: { type: "number", format: "float" },
              stock: { type: "integer" },
              image: {
                type: "string",
                format: "byte",
                description: "Product image in base64 or binary",
              },
              created_at: { type: "string", format: "date-time" },
              updated_at: { type: "string", format: "date-time" },
            },
          },
          CheckoutItem: {
            type: "object",
            required: ["product_id", "qty"],
            properties: {
              product_id: { type: "integer" },
              qty: { type: "integer", minimum: 1 },
            },
          },
          CheckoutPayload: {
            type: "object",
            required: ["items", "paid"],
            properties: {
              items: {
                type: "array",
                items: { $ref: "#/components/schemas/CheckoutItem" },
              },
              paid: { type: "number", format: "float" },
            },
          },
          CheckoutResponse: {
            type: "object",
            properties: {
              invoice_no: { type: "string" },
              total: { type: "number", format: "float" },
              paid: { type: "number", format: "float" },
              change: { type: "number", format: "float" },
              items: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    product_id: { type: "integer" },
                    name: { type: "string" },
                    qty: { type: "integer" },
                    price: { type: "number", format: "float" },
                    line_total: { type: "number", format: "float" },
                  },
                },
              },
              created_at: { type: "string", format: "date-time" },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    },

    apis: [
      path.join(__dirname, "./routes/*.js"),
      path.join(__dirname, "./routes/**/*.js"),
      path.join(__dirname, "./app/controllers/*.js"),
      path.join(__dirname, "./app/controllers/**/*.js"),
    ],
  };

  const swaggerSpec = swaggerJsdoc(options);
  app.use(
    `/docs`,
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, { explorer: true })
  );

  app.get(`/docs.json`, (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(swaggerSpec);
  });
};
