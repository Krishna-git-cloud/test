// AUTH-001: Basic Auth (BLOCK)
const header = "Authorization: Basic dXNlcjpwYXNz";

// AUTH-002: Hardcoded JWT secret (BLOCK)
const jwt_secret = "mySuperSecretKey123";

// SEC-001: Hardcoded password (BLOCK)
const password = "admin1234";

// NET-001: Plain HTTP (BLOCK)
fetch("http://api.internal-service.com/data");

// NET-004: TLS disabled (BLOCK)
const options = { rejectUnauthorized: false };

// LOG-003: Stack trace in response (BLOCK)
res.json({ error: err.stack });

// INF-003: Debug mode (WARN)
const DEBUG = "true";

// SEC-005: Generic secret (WARN)
const auth_token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9abcdefghijklmnop";
