const mongoose = require("mongoose");

const tenantConnections = {};

const getTenantConnection = async (tenantId) => {
  if (!tenantId) {
    throw new Error("Tenant ID is required");
  }

  if (tenantConnections[tenantId]) {
    return tenantConnections[tenantId];
  }

  const dbName = `${process.env.TENANT_DB_PREFIX}${tenantId}`;

  const connection = mongoose.createConnection(
    `mongodb://127.0.0.1:27017/${dbName}`,
    {
      maxPoolSize: 10,
      minPoolSize: 2,
    }
  );

  connection.on("connected", () => {
    console.log(`Tenant DB connected: ${dbName}`);
  });

  connection.on("error", (err) => {
    console.error(`Tenant DB error ${dbName}:`, err.message);
  });

  tenantConnections[tenantId] = connection;

  return connection;
};

module.exports = getTenantConnection;