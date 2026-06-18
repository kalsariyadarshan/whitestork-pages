import { AppConfig } from '@/utils/AppConfig';
import { DefaultSeo, NextSeo } from 'next-seo';
import { useEffect } from 'react';

const Index = () => {
  useEffect(() => {
    setTimeout(() => {
      window.location.replace('/life-saving-individual-first-aid-kit-match');
    }, 100);
  });
  return (
    <>
      <NextSeo
        title="My donation of life-saving first aid kits to Ukraine was just matched! That means double the first aid kits heading to Ukrainian defenders. You can double your impact in just 2 minutes, too. Donate now!"
        openGraph={{
          images: [
            {
              url: `https://deploy-preview-54--taupe-genie-4862ed.netlify.app/share-post-match.png`,
              width: 1910,
              height: 1000,
              alt: 'Share Post',
            },
            {
              url: `https://deploy-preview-54--taupe-genie-4862ed.netlify.app/share-post-match.png`,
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
            content: `https://deploy-preview-54--taupe-genie-4862ed.netlify.app/share-post-match.png`,
          },
          {
            name: 'twitter:title',
            content:
              'My donation of life-saving first aid kits to Ukraine was just matched! That means double the first aid kits heading to Ukrainian defenders. You can double your impact in just 2 minutes, too. Donate now!',
          },
        ]}
      />

      <DefaultSeo
        additionalMetaTags={[
          {
            name: 'og:image',
            content: `https://deploy-preview-54--taupe-genie-4862ed.netlify.app/share-post-match.png`,
          },
          {
            name: 'twitter:image',
            content: `https://deploy-preview-54--taupe-genie-4862ed.netlify.app/share-post-match.png?1234`,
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
              'My donation of life-saving first aid kits to Ukraine was just matched! That means double the first aid kits heading to Ukrainian defenders. You can double your impact in just 2 minutes, too. Donate now!',
          },
        ]}
      />
    </>
  );
};

export default Index;
