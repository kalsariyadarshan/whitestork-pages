import { AppConfig } from '@/utils/AppConfig';
import { DefaultSeo, NextSeo } from 'next-seo';
import { useEffect } from 'react';

const Index = () => {
  useEffect(() => {
    setTimeout(() => {
      window.location.replace('/life-saving-individual-first-aid-kit');
    }, 100);
  });
  return (
    <>
      <NextSeo
        title="Just donated to White Stork that’s equipping frontline soldiers in Ukraine with lifesaving first aid kits. It takes just 2 minutes to donate and make a difference!"
        openGraph={{
          images: [
            {
              url: `https://support.whitestork.us/SharePost.png`,
              width: 1910,
              height: 1000,
              alt: 'Share Post',
            },
            {
              url: `https://support.whitestork.us/SharePost.png`,
              width: 1910,
              height: 1000,
              alt: 'Share Post',
            },
          ],
        }}
      />

      <DefaultSeo
        additionalMetaTags={[
          {
            name: 'og:image',
            content: `https://support.whitestork.us/SharePost.png`,
          },
          {
            name: 'twitter:title',
            content:
              'Just donated to White Stork that’s equipping frontline soldiers in Ukraine with lifesaving first aid kits. It takes just 2 minutes to donate and make a difference!',
          },
        ]}
      />

      <DefaultSeo
        additionalMetaTags={[
          {
            name: 'og:image',
            content: `https://support.whitestork.us/SharePost.png`,
          },
          {
            name: 'twitter:image',
            content: `https://support.whitestork.us/SharePost.png?1234`,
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
            content:
              'Just donated to White Stork that’s equipping frontline soldiers in Ukraine with lifesaving first aid kits. It takes just 2 minutes to donate and make a difference!',
          },
        ]}
      />
    </>
  );
};

export default Index;
