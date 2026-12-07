const crypto = require('crypto');
const generateApiKey = () => {
    const randomKey = crypto.randomBytes(32).toString('hex');
    const apiKey = `gw_${randomKey}`;
    const hash = crypto.createHash('sha256').update(apiKey).digest('hex');
    return { apiKey, hash };
};
const hashApiKey = (apiKey)=>{
    return crypto.createHash('sha256').update(apiKey).digest('hex');
}
module.exports = { generateApiKey,hashApiKey};