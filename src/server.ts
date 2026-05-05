import { app } from './app';
import { env } from './env';
import { logger } from './utils/logger';

app.listen(env.PORT, () => {
  logger.info(`Server is running on http://localhost:${env.PORT}`);
  logger.info(`Swagger docs available at http://localhost:${env.PORT}/api-docs`);
});
