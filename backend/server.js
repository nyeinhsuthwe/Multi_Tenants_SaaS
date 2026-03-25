import { createApp } from './app.js'
import { connectDb } from './helper/db.js'
import { env } from './helper/env.js'
import { ensurePlatformAdmin } from './helper/seed.js'

async function bootstrap() {
  await connectDb()
  await ensurePlatformAdmin()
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
