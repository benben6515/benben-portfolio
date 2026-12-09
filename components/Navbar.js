import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

import benben from '../public/benben.svg'
import { StyledNavbar } from '../shared/styles'
import { langForRoute } from '../helper'

function Navbar() {
  const { pathname } = useRouter()
  const isTw = langForRoute(pathname) === 'zh-Hant-TW'

  return (
    <StyledNavbar>
      <Link href="/">
        <img src={benben.src} width="30px" alt="Benben" />
      </Link>
      <div className="buttons">
        <Link href="/">Home</Link>
        <Link href="/projects">Portfolio</Link>
        <a href={isTw ? '/resume/tw' : '/resume/en'} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
        <Link href={isTw ? '/' : '/tw'}>{isTw ? 'English' : '中文'}</Link>
      </div>
    </StyledNavbar>
  )
}

export default Navbar
