import { isLiveAiProviderConfigured } from './_lib/agents.js';
import { isUsingEnvSecret, sendJson } from './_lib/security.js';

export default async function handler(req, res) {
  return sendJson(res, 200, {
    ok: true,
    service: 'ProjectSphere RBAC & AI Gateway API',
    authSecretConfigured: isUsingEnvSecret(),
    mysqlConfigured: Boolean(process.env.MYSQL_URL || process.env.DATABASE_URL),
    aiProviderConfigured: isLiveAiProviderConfigured(),
    timestamp: new Date().toISOString(),
  });
}
