const fastify = require('fastify')({ logger: true })
const app = require('./app')

// registra o "app" como plugin
fastify.register(app)

fastify.listen({ port: 3000 }, (err, address) => {
  if (err) {
    console.error(err)
    process.exit(1)
  }

  console.log(`Servidor rodando em ${address}`)
})