const OpenCC = require('opencc-js');
const s2t = OpenCC.Converter({ from: 'cn', to: 'hk' });
console.log(s2t("用户"));
