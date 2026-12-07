const services = [
    {
        name:"TripNest",
        url:process.env.TRIPNEST_URL,
        path:"/api/tripnest",
        upstreamPrefix:"/api/v1"
    }
];
module.exports = services;
