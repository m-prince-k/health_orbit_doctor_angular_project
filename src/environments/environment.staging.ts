export const environment = {
    appVersion: require('../../package.json').version + '-stage',
    production: false,
    type: 'Staging',
    url: 'https://stage-api.healthorbit.ai/api/v1/',
    socket:"https://stage-api.healthorbit.ai:3000/",
    GOOGLE_TRANSLATE_API_KEY: "AIzaSyCeIna09LVvVOoEv_WICiXelz-2LWFMs10",
    CRYPTO_SECRET_KEY: "YOUR_CRYPTO_SECRET_KEY",
    reCaptcha:{
        siteKey:"6LcVoQArAAAAAIl_mxd7RsmXY3vvlj5MFJHXE1Zb",
    }
};
