(function() {
  if (window.__ELLIOT_WIDGET_LOADED__) return;
  window.__ELLIOT_WIDGET_LOADED__ = true;

  var iframe = document.createElement('iframe');
  iframe.src = 'https://ais-dev-vkmjtvi67rzeyaru7op42f-628436827783.us-east1.run.app/?embed=true';
  iframe.allow = 'microphone; autoplay';
  iframe.title = 'Elliot : 2XceL Senior Growth Concierge';
  iframe.style.cssText = 'position:fixed;bottom:16px;right:16px;width:440px;height:660px;max-width:95vw;max-height:88vh;border:none;z-index:2147483647;background:transparent;color-scheme:normal;';

  window.addEventListener('message', function(e) {
    if (!e.data || e.data.source !== 'elliot-voice-widget') return;
    if (e.data.state === 'minimized') {
      iframe.style.width = '250px';
      iframe.style.height = '84px';
    } else if (e.data.state === 'expanded') {
      iframe.style.width = '680px';
      iframe.style.height = '82vh';
    } else {
      iframe.style.width = '440px';
      iframe.style.height = '660px';
    }
  });

  document.body.appendChild(iframe);
})();
