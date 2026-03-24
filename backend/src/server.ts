import { createApp } from './app'
import { connectDb } from './config/db'
import { env } from './config/env'

async function bootstrap() {
  await connectDb()
  const app = createApp()
  app.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`API listening on http://localhost:${env.port}`)
  })
}

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server', error)
  process.exit(1)
})
