import { SQL } from 'bun';
import { drizzle } from 'drizzle-orm/bun-sql/postgres';
import { debugInit } from './debug.js';
import { UTC_STARTUP_PARAMETERS } from './session-time-zone.js';
debugInit.debug('[init.bun] Using Bun SQL (native) for database connections');
export const initDb = (connectionString, config) => {
    debugInit.debug('[init.bun] Initializing database with connection string (logger: {logger})', {
        logger: !!config.logger,
    });
    // Every connection opens in UTC, so `now()` defaults agree with `instant` columns.
    const client = new SQL(connectionString, { connection: UTC_STARTUP_PARAMETERS });
    const db = drizzle({ ...config, client });
    debugInit.debug('[init.bun] Database initialized successfully');
    return db;
};
export const initDbWithOptions = (poolConfig, config) => {
    debugInit.debug('[init.bun] Initializing database with pool config (min: {min}, max: {max}, logger: {logger})', {
        min: poolConfig.min ?? 0,
        max: poolConfig.max ?? 10,
        logger: !!config.logger,
    });
    const client = poolConfig.connectionString
        ? new SQL(poolConfig.connectionString, { connection: UTC_STARTUP_PARAMETERS })
        : new SQL({
            connection: UTC_STARTUP_PARAMETERS,
            hostname: poolConfig.host,
            port: poolConfig.port,
            database: poolConfig.database,
            username: poolConfig.user,
            password: poolConfig.password,
        });
    const db = drizzle({ ...config, client });
    debugInit.debug('[init.bun] Database initialized with custom pool configuration');
    return db;
};
export { createDb } from './factory.js';
export { getDbConnectionOptions, getDbConnectionParams } from './connection-options.js';
export { DB_COMPOSITION_ERROR_CODES, DbCompositionError, composeSchema, createUnitOfWork } from './composition.js';
//# sourceMappingURL=init.bun.js.map