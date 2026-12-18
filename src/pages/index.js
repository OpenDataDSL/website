import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import {AIHero, Spotlight, SpotlightEntsoe, HomepageFeatures, News} from '@site/src/components/HomepageFeatures';
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React, { useEffect } from 'react'
import Heading from '@theme/Heading';
import styles from './index.module.css';
import {configureAnimations} from '/js/odsl.js';


export default function Home() {
  const {siteConfig} = useDocusaurusContext();

  useEffect(() => {
    configureAnimations();
  }, [])

  return (
    <Layout title={`${siteConfig.title}`} description="The Energy Intelligence Platform">
      <main>
        <AIHero />
        <Spotlight />
        <SpotlightEntsoe />
        <HomepageFeatures />
        <News />
      </main>
    </Layout>
  );
}
