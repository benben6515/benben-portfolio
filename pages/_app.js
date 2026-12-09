import React, { useEffect } from 'react'
import { useRouter } from 'next/router'

import Layout from '../components/Layout'
import { langForRoute } from '../helper'

function MyApp({ Component, pageProps }) {
  const { pathname } = useRouter()

  // _document only runs on the server, so follow client-side navigation.
  useEffect(() => {
    document.documentElement.lang = langForRoute(pathname)
  }, [pathname])

  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  )
}

export default MyApp
