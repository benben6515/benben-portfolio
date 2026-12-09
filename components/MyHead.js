import React from 'react'
import Head from 'next/head'
import { SITE_URL } from '../config'

function MyHead({ title, description }) {
  return (
    <Head>
      <title>{title}</title>
      <link rel="icon" href="/benben.svg" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="keywords" content="web development, front end, programming, AI agent, OpenCode" />
      {description && (
        <>
          <meta name="description" content={description} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:type" content="website" />
          <meta property="og:image" content={`${SITE_URL}/images/og-home.jpg`} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={title} />
          <meta name="twitter:description" content={description} />
        </>
      )}
    </Head>
  )
}

export default MyHead
