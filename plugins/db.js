"use strict";

const fp = require("fastify-plugin");
const mysql = require("mysql2/promise");

async function dbConnector(fastify, options) {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "aula_tasks",
  });

  fastify.decorate("db", connection);
}

module.exports = fp(dbConnector);
