const ApiKey = require('../models/apiKeys');
const{hashApiKey} = require('../utils/apiKey');

const apiKeyAuth = async(req,res,next)=>{
    try{
        const apiKey = req.headers['x-api-key'];
        if(!apiKey){
            return res.status(401).json({
                success:false,
                message:"API key is missing"
            });
        }
        const hashedKey = hashApiKey(apiKey);
        const apiKeyRecord = await ApiKey.findOne({keyHash:hashedKey,status:'active'});
        if(!apiKeyRecord){
            return res.status(401).json({
                success:false,
                message:"Invalid or revoked API key"
            });
        }
        if(apiKeyRecord.expiresAt && apiKeyRecord.expiresAt < new Date()){
            return res.status(401).json({
                success:false,
                message:"API key has expired"
            });
        }
        req.apiKey = {
            id:apiKeyRecord.id,
            name:apiKeyRecord.name,
            status:apiKeyRecord.status,
            expiresAt:apiKeyRecord.expiresAt,
            RATE_LIMIT:apiKeyRecord.rateLimit,
            WINDOW_SECONDS:apiKeyRecord.windowSeconds
        }
        next();
    } catch (error) {
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
}


module.exports = apiKeyAuth;