import Head from 'next/head';
import { useRouter } from 'next/router';
import { DefaultSeo, NextSeo } from 'next-seo';
import { AppConfig } from '@/utils/AppConfig';

type IMetaProps = {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  canonical?: string;
};

const Meta = (props: IMetaProps) => {
  const router = useRouter();

  return (
    <>
      <Head>
        <meta charSet="UTF-8" key="charset" />
        <meta
          name="viewport"
          content="width=device-width,initial-scale=1"
          key="viewport"
        />
        <link
          rel="apple-touch-icon"
          href={`${router.basePath}/apple-touch-icon.png`}
          key="apple"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href={`${router.basePath}/favicon-32x32.png`}
          key="icon32"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href={`${router.basePath}/favicon-16x16.png`}
          key="icon16"
        />
        <link
          rel="icon"
          href={`${router.basePath}/favicon.ico`}
          key="favicon"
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

        <script
          defer
          dangerouslySetInnerHTML={{
            __html: `(function(f,u,n,r,a,i,s,e){var data={window:window,document:document,tag:"script",data:"funraise",orgId:f,uri:u,common:n,client:r,script:a};var scripts;var funraiseScript;data.window[data.data]=data.window[data.data]||[];if(data.window[data.data].scriptIsLoading||data.window[data.data].scriptIsLoaded)return;data.window[data.data].loading=true;data.window[data.data].push("init",data);scripts=data.document.getElementsByTagName(data.tag)[0];funraiseScript=data.document.createElement(data.tag);funraiseScript.async=true;funraiseScript.src=data.uri+data.common+data.script+"?orgId="+data.orgId;scripts.parentNode.insertBefore(funraiseScript,scripts)})('c46acbd6-3f4b-4b00-b54e-3495ea7e1a1e','https://assets.funraise.io','/widget/common/2.0','/widget/client','/inject-form.js');`,
          }}
        />
        <script>
          {`window.funraise.push('create', { form: 31641 }, {
        selector: '#fr-placed-form-container-31641',
        type: 'grow_contained',
    });`}
        </script>

        {/* begin Convert Experiences code */}
        <script
          type="text/javascript"
          src="//cdn-4.convertexperiments.com/js/10042053-10043478.js"
        ></script>
        {/* end Convert Experiences code  */}
        <meta name="robots" content="noindex,nofollow"></meta>
      </Head>

      <NextSeo
        title={props.title}
        description={props.description}
        canonical={props.canonical}
        openGraph={{
          title: props.ogTitle,
          description: props.ogDescription,
          url: props.canonical,
          locale: AppConfig.locale,
          site_name: AppConfig.site_name,
        }}
      />

      <DefaultSeo
        additionalMetaTags={[
          {
            name: 'og:image',
            content: `${router.basePath}/og-img.png`,
          },
          {
            name: 'twitter:image',
            content: `${router.basePath}/og-img.png`,
          },
          {
            name: 'twitter:card',
            content: 'summary_large_image',
          },
          {
            name: 'twitter:site',
            content: AppConfig.site_name,
          },
          {
            name: 'twitter:title',
            content: props.title,
          },
          {
            name: 'twitter:description',
            content: props.description,
          },
        ]}
      />

      {/* Google Tag Manager (noscript)  */}
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-K54P78R"
          height="0"
          width="0"
          style={{
            display: 'none',
            visibility: 'hidden',
          }}
        ></iframe>
      </noscript>
      {/* End Google Tag Manager (noscript)  */}
    </>
  );
};

export { Meta };
