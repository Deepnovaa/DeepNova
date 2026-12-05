import { useEffect, useRef, useState } from 'react';

export function JobBoardEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'error' | 'ready' | 'empty'>('loading');
  const embedCode = import.meta.env.VITE_JOB_BOARD_EMBED_CODE || '';

  useEffect(() => {
    if (!embedCode || !containerRef.current) {
      setStatus('empty');
      return;
    }

    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(embedCode, 'text/html');
      const iframe = doc.querySelector('iframe');
      
      if (iframe && iframe.src) {
        // Handle iframe embed
        const newIframe = document.createElement('iframe');
        newIframe.src = iframe.src;
        newIframe.className = "w-full min-h-[600px] border-0 rounded-xl";
        newIframe.onload = () => setStatus('ready');
        newIframe.onerror = () => setStatus('error');
        containerRef.current.innerHTML = '';
        containerRef.current.appendChild(newIframe);
      } else {
        // Script providers need the original HTML structure and script execution order.
        containerRef.current.innerHTML = embedCode;

        const scripts = Array.from(containerRef.current.querySelectorAll('script'));
        if (scripts.length === 0) {
          setStatus('ready');
          return;
        }

        let scriptLoaded = false;
        scripts.forEach((oldScript) => {
          const newScript = document.createElement('script');
          Array.from(oldScript.attributes).forEach((attr) => {
            newScript.setAttribute(attr.name, attr.value);
          });
          newScript.textContent = oldScript.textContent;
          newScript.onload = () => {
            scriptLoaded = true;
            setStatus('ready');
          };
          newScript.onerror = () => setStatus('error');
          oldScript.replaceWith(newScript);
        });

        window.setTimeout(() => {
          if (!scriptLoaded) setStatus('ready');
        }, 5000);
      }
    } catch (e) {
      setStatus('error');
    }
  }, [embedCode]);

  if (status === 'empty') {
    return (
      <div className="p-8 text-center bg-slate-100 rounded-xl border border-dashed border-slate-300">
        <h3 className="text-lg font-semibold">Job Board Not Configured</h3>
        <p className="text-sm text-slate-600 mt-2">Paste your provider's embed code into <code>.env.local</code> to see live jobs.</p>
      </div>
    );
  }

  if (status === 'error') {
    return <div className="p-8 text-center text-red-600 bg-red-50 rounded-xl">Failed to load the job board embed. Please check the code.</div>;
  }

  return (
    <div className="relative">
      {status === 'loading' && <div className="absolute inset-0 flex items-center justify-center bg-white/80">Loading jobs...</div>}
      <div ref={containerRef} className="w-full min-h-[600px] rounded-xl overflow-hidden bg-white" />
    </div>
  );
}
