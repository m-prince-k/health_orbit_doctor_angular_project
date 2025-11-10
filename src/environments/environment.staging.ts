export const environment = {
    appVersion: require('../../package.json').version + '-stage',
    production: false,
    type: 'Staging',
    url: 'https://stage-api.healthorbit.ai/api/v1/',
    socket:"https://stage-api.healthorbit.ai:3000/",
    // WebSocket URL for audio transcription service (chunked streaming)
    audioWebSocketUrl:"wss://newdev-scribe.healthorbit.ai",
    hyper4URL:"https://stage_aitsc.healthorbit.ai/api/healthorbit/v1/process-audio",
    // hyper4URL:"https://prod-ai.healthorbit.ai/api/healthorbit/v1/process-audio",
    // socket:"https://wss.healthorbit.ai:3000",
    // hyper4URL:"https://aitsc.healthorbit.ai/api/healthorbit/v1/process-audio",
    hyper4Token:"8f3c2a7e1b9f6d3a4c2e8b0d9a7e6f3b5c2a1e9d7b6f8c1e3a9b2c4d5f6e7a8",
    GOOGLE_TRANSLATE_API_KEY: "AIzaSyCeIna09LVvVOoEv_WICiXelz-2LWFMs10",
    CRYPTO_SECRET_KEY: "YOUR_CRYPTO_SECRET_KEY",
    reCaptcha:{
        siteKey:"6LcVoQArAAAAAIl_mxd7RsmXY3vvlj5MFJHXE1Zb",
    }
};
