import { useEffect, useRef } from 'react';

const container_id = 'tradingview_84dfe';
let tvScriptLoadingPromise;

export default function TVWidget({ symbol, theme }) {
  const onLoadScriptRef = useRef();

  useEffect(() => {
    onLoadScriptRef.current = createWidget;

    if (!tvScriptLoadingPromise) {
      tvScriptLoadingPromise = new Promise((resolve) => {
        const script = document.createElement('script');
        script.id = 'tradingview-widget-loading-script';
        script.src = 'https://s3.tradingview.com/tv.js';
        script.type = 'text/javascript';
        script.onload = resolve;

        document.head.appendChild(script);
      });
    }

    tvScriptLoadingPromise.then(() => onLoadScriptRef.current?.());

    return () => {
      onLoadScriptRef.current = null;
      return undefined;
    };

    function createWidget() {
      if (document.getElementById(container_id) && 'TradingView' in window) {
        const options = {
          autosize: true,
          symbol,
          interval: 'D',
          timezone: 'Etc/UTC',
          theme,
          style: '1',
          locale: 'en',
          toolbar_bg: '#f1f3f6',
          enable_publishing: false,
          allow_symbol_change: true,
          container_id,
          disabled_features: ['header_chart_type', 'header_symbol_search'],
          save_image: false,
        };
        
        new window.TradingView.widget(options);
      }
    }
  }, [symbol, theme]);

  return <div className="w-full h-full" id={container_id} />;
}