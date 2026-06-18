import '../styles/global.css';

import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import Script from 'next/script';
import { useEffect } from 'react';

declare global {
  interface Window {
    dataLayer?: {
      event: string;
    }[];
  }
}

const MyApp = ({ Component, pageProps }: AppProps) => {
  const router = useRouter();
  useEffect(() => {
    const I = setInterval(() => {
      const existingMetaTags: any = document.querySelector(
        'meta[name="robots"]'
      );
      if (existingMetaTags) existingMetaTags.content = 'noindex,nofollow';
      if (
        existingMetaTags &&
        existingMetaTags.getAttribute('content') === 'index,follow'
      ) {
        existingMetaTags.remove();
        clearInterval(I);
      }
    }, 10);

    return () => {
      clearInterval(I);
    };
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window) {
      const setCookie = (name: string, value: string) => {
        const expirationDate = new Date();
        expirationDate.setDate(expirationDate.getDate() + 90);

        const expires = expirationDate.toUTCString();
        document.cookie = `${name}=${value}; Path=/; Expires=${expires}`;
      };

      if (router.asPath.includes('today')) {
        window.localStorage.setItem('isToday', 'true');
      }
      if (router.query.utm_campaign) {
        setCookie('utm_campaign', `${router.query.utm_campaign}`);
      }
      if (router.query.utm_medium) {
        setCookie('utm_medium', `${router.query.utm_medium}`);
      }
      if (router.query.utm_source) {
        setCookie('utm_source', `${router.query.utm_source}`);
      }
      if (router.query.vmd) {
        setCookie('vmd', `${router.query.vmd}`);
      }
      if (router.query.uqaid) {
        setCookie('uqaid', `${router.query.uqaid}`);
      }
      if (router.query.utm_adid) {
        setCookie('utm_adid', `${router.query.utm_adid}`);
      }
    }
  }, [router.query]);

  return (
    <>
      <Script id="fr-placed-form-container-31641" strategy="afterInteractive">
        {`
        (function(f,u,n,r,a,i,s,e){var data={window:window,document:document,tag:"script",data:"funraise",orgId:f,uri:u,common:n,client:r,script:a};var scripts;var funraiseScript;data.window[data.data]=data.window[data.data]||[];if(data.window[data.data].scriptIsLoading||data.window[data.data].scriptIsLoaded)return;data.window[data.data].loading=true;data.window[data.data].push("init",data);scripts=data.document.getElementsByTagName(data.tag)[0];funraiseScript=data.document.createElement(data.tag);funraiseScript.async=true;funraiseScript.src=data.uri+data.common+data.script+"?orgId="+data.orgId;scripts.parentNode.insertBefore(funraiseScript,scripts)})('c46acbd6-3f4b-4b00-b54e-3495ea7e1a1e','https://assets.funraise.io','/widget/common/2.0','/widget/client','/inject-form.js');
      `}
      </Script>
      <Script id="fr-placed-form-container-31641" strategy="afterInteractive">
        {`
        window.funraise.push('create', { form: 31641 }, {
          selector: '#fr-placed-form-container-31641',
          type: 'grow_contained',
      });
      `}
      </Script>
      <Script id="fr-placed-form-container-33090" strategy="afterInteractive">
        {`
        window.funraise.push('create', { form: 33090 }, {
          selector: '#fr-placed-form-container-33090',
          type: 'grow_contained',
      });
      `}
      </Script>

      <Script>
        {`
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-NLT5SQ8');
      `}
      </Script>

      <link
        rel="preload"
        href="https://static.everyaction.com/ea-actiontag/at.min.css"
        as="style"
      />
      <link
        rel="preload"
        href="https://nvlupin.blob.core.windows.net/designs/CustomStylesheet_2e03b998b7b3c6f362d7f4ae0802296aa368f567d53b32432e7c0d5fab82c63f.css"
        as="style"
      />

      <link
        rel="preload"
        href="https://static.everyaction.com/ea-actiontag/at.js"
        as="script"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="https://static.everyaction.com/ea-actiontag/at.min.css"
        as="style"
      />
      <link
        rel="preload"
        href="https://nvlupin.blob.core.windows.net/designs/CustomStylesheet_3be2fdb21c60a25eef4740084877ddb1a5e5264ff0a826f33c7426cb9593341c.css"
        as="style"
      ></link>

      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-NLT5SQ8"
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        ></iframe>
      </noscript>

      <Component {...pageProps} />
    </>
  );
};

export default MyApp;
