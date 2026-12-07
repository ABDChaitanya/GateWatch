const mongoose = require('mongoose');
const apiKeySchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    keyHash:{
        type:String,
        required:true,
        trim:true,
        select:false
    },
    status:{
        type:String,
        enum:["active","revoked"],
        default:"active"
    },
    expiresAt:{
        type:Date,
        default:null
    },
    rateLimit:{
        type:Number,
        default:100,
        min:1
    },
    windowSeconds:{
        type:Number,
        default:60,
        min:1
    }
},{
    timestamps:true
});
module.exports = mongoose.model('ApiKey',apiKeySchema);
