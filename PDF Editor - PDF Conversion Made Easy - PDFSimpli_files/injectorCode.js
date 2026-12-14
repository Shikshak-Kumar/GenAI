
// Auto-generated on 2026-11-19T10:04:46.753Z
(() => {
  const ROOT_ID = 'react-widget-root';
  const ROOT_CLASS = 'chatsimpli-root'; 
  const DEPLOY_BASE = 'https://static-bw.worksimpli.io/chatsimpli-resources/prod/scripts';
  const isDeploy = true;

  function injectReactWidget() {
    // Determine base URL
    let WIDGET_URL_BASE = DEPLOY_BASE;
    if (!isDeploy || WIDGET_URL_BASE === '.') {
      const currentScript = document.currentScript || (() => {
        const scripts = document.getElementsByTagName('script');
        return scripts[scripts.length - 1];
      })();
      if (currentScript && currentScript.src) {
        WIDGET_URL_BASE = currentScript.src.substring(0, currentScript.src.lastIndexOf('/'));
      }
    }

    let container = document.getElementById(ROOT_ID);
    if (!container) {
      container = document.createElement('div');
      container.id = ROOT_ID;
      document.body.appendChild(container);
    }

    if (!container.classList.contains(ROOT_CLASS)) {
      container.classList.add(ROOT_CLASS);
    }

    container.style.cssText = `
      position: fixed !important;
      z-index: 2147483640 !important;
    `;

    // Inject CSS
    const cssLink = document.createElement('link');
    cssLink.rel = 'stylesheet';
    cssLink.href = `${WIDGET_URL_BASE}/main.da39a3ee.css`;
    document.head.appendChild(cssLink);

    // Inject JS
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.charset = 'utf-8';
    script.async = true;
    script.src = `${WIDGET_URL_BASE}/main.f72ae529.js`;
    document.head.appendChild(script);
  }

  injectReactWidget();
})();
