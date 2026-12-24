const singleSpaAngularWebpack = require('single-spa-angular/lib/webpack').default;

module.exports = (config, options) => {
  config.externals = ["@udistrital/planeacion-utilidades-module"];
  const singleSpaWebpackConfig = singleSpaAngularWebpack(config, options);

  // Angular ya genera los source maps con su SourceMapDevToolPlugin; si single-spa-angular
  // además activa `devtool`, ambos emiten main.js.map y webpack falla con "Conflict".
  singleSpaWebpackConfig.devtool = false;

  // Feel free to modify this webpack config however you'd like to
  return singleSpaWebpackConfig;
};
