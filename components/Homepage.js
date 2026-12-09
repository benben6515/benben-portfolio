import { useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import styled from '@emotion/styled'
import MyHead from './MyHead'

import { SectionWrapper, HomepageTitle, HomepageTitleGlowFrom, HomepageTitleGlowTo, Card, CardInfo, ButtonWrapper, Button, AboutMe } from '../shared/styles'
import TypingEffect from './TypingEffect'
import SkillWall from './SkillWall'
import Testimonials from './Testimonials'
import { BsTelephone, BsGithub } from 'react-icons/bs'
import Chatbot from './Chatbot'
import { AiOutlineMail, AiOutlineCopy } from 'react-icons/ai'
import { copyToBoard, yearsSince } from '../helper'

const BackgroundEffect = dynamic(() => import('./BackgroundEffect'))

const QrSection = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;
`

const QrInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  h4 {
    color: #7d7;
    font-size: 1.1rem;
  }
`

const CopyButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: transparent;
  border: 1px solid #7d7;
  color: #7d7;
  border-radius: 0.25rem;
  cursor: pointer;
  font-family: inherit;
  font-size: 1rem;
  transition: 0.3s;
  &:hover {
    background: #7d7;
    color: #fff;
  }
`

const CAREER_START = { year: 2021, month: 11 } // 王一設計到職
const careerYears = yearsSince(CAREER_START.year, CAREER_START.month)

// Position of the years-of-experience paragraph inside `aboutParagraphs` (same in both languages).
// Its value depends on the clock, so the build-time HTML may differ from the client render;
// suppressHydrationWarning below lets the client value win instead of re-rendering the whole page.
const YEARS_PARAGRAPH_INDEX = 1

const content = {
  en: {
    pageTitle: 'Benben | Front-End Engineer (React / Vue · AI / ADE)',
    pageDescription: 'Benben (翁士育), front-end engineer from Taiwan. React / Vue, AI-assisted development with Herdr + OpenCode. Portfolio, resume and projects.',
    resumeLink: '/resume/en',
    resumeBtn: '👉 Check my Resume',
    projectsBtn: '👉 Check my Projects',
    blogBtn: '👉 Check my Blog',
    qrCode: '/images/qr-code.png',
    aboutTitle: 'About me',
    hashtags: '#Front-End🧙🏼 #OpenCode🤖 #Vim💫 #Reading📚',
    aboutParagraphs: [
      'A passionate, continuously learning Front-End developer who was born in 1995. I love sharing technology and appreciate open-source culture. I have hands-on experience with two Front-End frameworks (React/Vue). I look forward to developing awesome products.',
      `I have ${careerYears}+ years of development experience, mainly focused on the front-end with some back-end basics, and I use AI to keep development speed and quality in balance.`,
      'I have worked on large 3D projects, built products from 0 to 1, and led the front-end team, solving specific web performance issues and improving page loading speed by 300%.',
      <>
        <b>Herdr + OpenCode, by the way.</b> My daily setup is Herdr App with OpenCode (an open-source AI coding agent), plus NeoVim (LazyVim) inside Herdr — treating AI as a teammate rather than a consultant, which makes me 30%+ faster than the average developer.
      </>,
      'In 2026 I completed a 30-day iThome Ironman series, "[ opencode ] open-source AI coding agent" (AI Engineering track), documenting this Agentic Development Environment (ADE) workflow in full.',
      'I have a solid reading habit and keep my own reading list. Beyond reading, I enjoy trying different things, such as practicing bass and visiting cafés.',
    ],
    goals: [
      'Short-term goal: keep polishing my ADE (Agentic Development Environment) — turning conventions, skills, subagents and automation into a repeatable process so my AI teammates produce more reliable output.',
      'Medium-term goal: combine front-end expertise with AI-assisted workflows and become an engineer who can lead a team building with AI. Front-end is easy to learn but hard to master, and I am still on my way.',
      'Long-term goal: Be a "unicorn" developer. Not just limited to Front-End but also includes Back-End, Design, etc.',
    ],
    closing:
      'There are so many front-end developers, but very few are outstanding. If you think I am the candidate you are looking for, feel free to contact me.',
    ps: 'ps. If you use Vim (NeoVim) as your daily development tool, hurry and get this guy on your team!',
    qrTip: 'Scan QR code to view on mobile',
    copyLink: 'Copy link',
    copied: 'Copied!',
  },
  tw: {
    pageTitle: 'Benben | 前端工程師（React / Vue · AI / ADE）',
    pageDescription: 'Benben（翁士育），台灣前端工程師。擅長 React / Vue，以 Herdr + OpenCode 打造 AI 協作開發流程（ADE）。作品集、履歷與專案介紹。',
    resumeLink: '/resume/tw',
    resumeBtn: '👉 查看履歷',
    projectsBtn: '👉 查看作品集',
    blogBtn: '👉 查看部落格',
    qrCode: 'https://i.imgur.com/jYTOeTV.png',
    aboutTitle: 'About（關於我）',
    hashtags: '#前端🧙🏼 #OpenCode🤖 #Vim💫 #閱讀📚',
    aboutParagraphs: [
      '1995 年生，是一位有熱情、不斷學習新技術、樂於分享的開發者，喜歡 Open source 文化，目前擁有前端框架（React/Vue）技術，期望能開發出讓人驚豔的作品。',
      `擁有 ${careerYears}+ 年的開發經驗，主要專注在前端的領域，但後端也會一些基本，並能善用 AI 提升產能，取得開發進度與品質的平衡。`,
      '曾參與過大型 3D 專案開發、產品從 0 到 1 的實現、擔任過前端組長，解決特定的網頁效能問題，幫助網頁載入速度提升 300%。',
      <>
        <b>Herdr + OpenCode, by the way.</b> 目前的主力工具是 Herdr App 配 OpenCode（開源 AI coding agent），並在 Herdr 裡使用 NeoVim (LazyVim)——把 AI 當隊友而不是顧問，開發速度是其他開發者的 30% 以上。
      </>,
      '2026 年在 iThome 鐵人賽 30 天完賽（AI Engineering 組），以「[ opencode ] 開源 AI coding agent」把這套 Agentic Development Environment（ADE）的工作流完整寫成系列文。',
      '有良好的閱讀習慣，有自己維護一份閱讀清單，除了閱讀之外，也喜歡嘗試各種活動，比如：練習 Bass、去咖啡廳。',
    ],
    goals: [
      '短期目標：持續打磨自己的 ADE（Agentic Development Environment），把規範、Skills、subagent 與自動化整理成可複製的流程，讓 AI 隊友的輸出更穩定。',
      '中長目標：把前端專業與 AI 協作工作流結合，成為能帶領團隊用 AI 開發的工程師。前端是易學難精的職業，但仍然繼續前進中。',
      '長期目標：成為獨角獸（Unicorn）開發者，不只局限於資深前端工程師，包含後端、設計等等。',
    ],
    closing: '如果覺得我是您需要的人才，歡迎隨時與我聊聊。',
    ps: 'ps. 如果您使用 Vim(NeoVim) 作為日常開發的工具，快把他招入團隊吧！',
    qrTip: '掃瞄 QRcode 在手機上查看',
    copyLink: '複製連結',
    copied: '已複製！',
  },
}

function Homepage({ data, lang = 'en' }) {
  const t = content[lang]
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    copyToBoard(window.location.href)
      .then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      })
      .catch((err) => {
        console.error('Failed to copy:', err)
      })
  }

  return (
    <>
      <BackgroundEffect />

      <MyHead title={t.pageTitle} description={t.pageDescription} />

      <SectionWrapper>
        <HomepageTitle>
          Hi, I'm{' '}
          <span>
            Benben.
            <HomepageTitleGlowFrom aria-hidden="true">Benben.</HomepageTitleGlowFrom>
            <HomepageTitleGlowTo aria-hidden="true">Benben.</HomepageTitleGlowTo>
          </span>
        </HomepageTitle>
        <TypingEffect />
        <Card>
          <img className="img" src={data.avatar} alt={lang === 'en' ? "Benben's avatar" : 'Benben 的大頭照'} />
          <CardInfo>
            <h3>
              {data.englishName}
              <span>（{data.name}）</span>
            </h3>
            <p>
              <BsTelephone aria-hidden="true" /> {data.phone}
            </p>
            <a href="mailto:z2266109@gmail.com">
              <AiOutlineMail aria-hidden="true" /> {data.email}
            </a>
            <a href={data.github} target="_blank" rel="noopener noreferrer">
              <p>
                <BsGithub aria-hidden="true" /> {data.github.slice(-10)}
              </p>
            </a>
          </CardInfo>
        </Card>

        <ButtonWrapper>
          <Button className="btn">
            <Link href={t.resumeLink}>
              <span>{t.resumeBtn}</span>
            </Link>
          </Button>
          <Button className="btn">
            <Link href="/projects">
              <span>{t.projectsBtn}</span>
            </Link>
          </Button>
          <Button className="btn">
            <Link href="https://benben.me">
              <span>{t.blogBtn}</span>
            </Link>
          </Button>
        </ButtonWrapper>

        <Chatbot lang={lang} />
      </SectionWrapper>

      <AboutMe>
        <QrSection>
          <img src={t.qrCode} width={150} height={150} alt="QR code" loading="lazy" />
          <QrInfo>
            <h4>{t.qrTip}</h4>
            <CopyButton onClick={handleCopy}>
              <AiOutlineCopy aria-hidden="true" />
              {copied ? t.copied : t.copyLink}
            </CopyButton>
          </QrInfo>
        </QrSection>
        <h3>{t.aboutTitle}</h3>
        <h3>{t.hashtags}</h3>
        <br />
        {t.aboutParagraphs.map((p, i) => (
          <p key={i} suppressHydrationWarning={i === YEARS_PARAGRAPH_INDEX}>
            {p}
          </p>
        ))}
        <br />
        {t.goals.map((g, i) => (
          <p key={i}>{g}</p>
        ))}
        <br />
        <p>{t.closing}</p>
        <br />
        <p>{t.ps}</p>
      </AboutMe>

      <Testimonials lang={lang} />

      <SkillWall />
    </>
  )
}

export default Homepage
