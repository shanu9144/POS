import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import path from 'path';
import yaml from 'yaml';

const router = Router();

const specPath = path.resolve(__dirname, '../../..', 'docs', 'api-spec.yaml');
const specDoc = yaml.parse(fs.readFileSync(specPath, 'utf8'));

router.get('/spec.yaml', (_req, res) => {
  res.type('application/yaml').send(fs.readFileSync(specPath, 'utf8'));
});

router.use('/', swaggerUi.serve, swaggerUi.setup(specDoc));

export default router;


