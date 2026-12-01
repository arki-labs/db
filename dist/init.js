import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import { debugInit } from './debug.js';
import { withUtcSessions } from './session-time-zone.js';
const Pool = pg.Pool;
debugInit.debug('[init] Using pg (pure JS) for database connections');
export const initDb = (connectionString, config) => {
    debugInit.debug('[init] Initializing database with connection string (logger: {logger})', {
        logger: !!config.logger,
    });
    // Every connection runs in UTC, so `now()` defaults agree with `instant` columns.
    const client = new Pool(withUtcSessions({ connectionString }));
    const db = drizzle({ ...config, client });
    debugInit.debug('[init] Database initialized successfully (sessions pinned to UTC)');
    return db;
};
export const initDbWithOptions = (poolConfig, config) => {
    debugInit.debug('[init] Initializing database with pool config (min: {min}, max: {max}, logger: {logger})', {
        min: poolConfig.min ?? 0,
        max: poolConfig.max ?? 10,
        logger: !!config.logger,
    });
    // Every connection runs in UTC; a caller's own `verify` still runs after the pin.
    const client = new Pool(withUtcSessions(poolConfig));
    const db = drizzle({ ...config, client });
    debugInit.debug('[init] Database initialized with custom pool configuration (sessions pinned to UTC)');
    return db;
};
export { createDb } from './factory.js';
export { getDbConnectionOptions, getDbConnectionParams } from './connection-options.js';
export { DB_COMPOSITION_ERROR_CODES, DbCompositionError, composeSchema, createUnitOfWork } from './composition.js';
//# sourceMappingURL=init.js.map