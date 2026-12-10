import React from 'react'
import styled from '@emotion/styled'
import Link from 'next/link'
import MyHead from './MyHead'
import ProjectMedia from './ProjectMedia'
import { SiJavascript, SiTypescript, SiHtml5, SiReact, SiVuedotjs, SiNodedotjs, SiNetlify, SiMysql, SiSequelize, SiVim, SiGit, SiOpencode } from 'react-icons/si'
import { FaCss3Alt } from 'react-icons/fa'
import { BsTelephone, BsGithub } from 'react-icons/bs'
import { AiOutlineMail, AiOutlineRollback, AiOutlineCopy, AiOutlinePrinter } from 'react-icons/ai'
import { IoLanguageOutline } from 'react-icons/io5'

import { copyToBoard } from '../helper'

const labels = {
  en: {
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Education/Experience',
    references: 'References',
    blogs: 'Blogs',
    personalBlog: 'Personal blog',
    personalBlogDesc: 'Record some note, reading experience .etc.',
    collabBlog: 'Collaborative blog',
    collabBlogDesc: 'Collaborative blog with Lidemy classmates.',
    ironman: 'iThome Ironman: [ opencode ] open-source AI coding agent',
    ironmanDesc: '2026 Ironman (AI Engineering track), 30 articles in 30 days, on my day-to-day workflow with OpenCode.',
    backToHome: 'Back to Home',
    toggleLang: 'Toggle Language (切換語言)',
    copyLink: 'Copy Link',
    printResume: 'Print Resume',
    pageTitle: "Benben's Resume | Front-End Engineer",
    pageDescription:
      'Resume of Benben (翁士育), front-end engineer: experience at Moldintel, Classcipe and more, skills (React / Vue, AI / ADE), projects and references.',
  },
  tw: {
    skills: (
      <>
        Skills<span>（技能）</span>
      </>
    ),
    projects: (
      <>
        Projects<span>（專案）</span>
      </>
    ),
    experience: (
      <>
        Education/Experience<span>（學經歷）</span>
      </>
    ),
    references: (
      <>
        References<span>（其他參考）</span>
      </>
    ),
    blogs: '部落格',
    personalBlog: '個人部落格',
    personalBlogDesc: '記錄一些程式筆記、讀書心得的地方。',
    collabBlog: '共筆技術部落格',
    collabBlogDesc: '跟 Lidemy 學長姐們一起寫的共筆部落格。',
    ironman: 'iThome 鐵人賽：[ opencode ] 開源 AI coding agent',
    ironmanDesc: '2026 鐵人賽 AI Engineering 組，30 天完賽，記錄 OpenCode 的開發日常與工作流。',
    backToHome: '返回首頁',
    toggleLang: 'Toggle Language (切換語言)',
    copyLink: '複製連結',
    printResume: '列印履歷',
    pageTitle: 'Benben 的履歷 | 前端工程師',
    pageDescription: 'Benben（翁士育）的前端工程師履歷：智穎智能、Classcipe 等工作經歷、技能（React / Vue、AI / ADE）、專案與參考連結。',
  },
}

const PageWrapper = styled.div`
  width: 100%;
  min-height: 100vh;
  position: absolute;
  top: 0;
  left: 0;
  background: #eee;
  z-index: 10;
  svg {
    color: #333;
  }
  /* The global link colour is 4.4:1 on this white sheet; this passes WCAG AA. */
  a,
  a:visited {
    color: #5061ff;
  }
`

const ProfileWrapper = styled.main`
  gap: 2rem;
  background: #fff;
  width: clamp(300px, 70%, 960px);
  max-width: calc(100% - 4rem); /* content-box: keeps the 2rem padding inside narrow screens */
  margin: 1rem auto 5rem;
  border-radius: 0.75rem;
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.2);
  padding: 2rem;
  @media screen and (min-width: 750px) {
    padding: 3rem;
  }
  @media print {
    padding: 0 1rem;
    width: 100%;
    max-width: none;
    box-shadow: none;
  }
`

const IconWrapper = styled.section`
  display: flex;
  justify-content: flex-end;
  width: clamp(300px, 70%, 960px);
  margin: 5rem auto 2rem;
  gap: 2rem;
  @media print {
    display: none;
  }
`

const IconItem = styled.button`
  position: relative;
  width: 2.5rem;
  height: 2.5rem;
  display: grid;
  place-items: center center;
  text-align: center;
  border-radius: 50%;
  padding: 0;
  border: none;
  font: inherit;
  color: inherit;
  background: #fafafa;
  box-shadow:
    1px 1px 5px rgba(0, 0, 0, 0.2),
    inset 2px 2px 5px rgba(255, 255, 255, 1),
    inset -2px -2px 5px rgba(255, 255, 255, 0.8);
  filter: brightness(1);
  transition: 0.3s;
  cursor: pointer;
  &:hover {
    filter: brightness(0.7);
  }
  &::before {
    content: attr(data-tooltip);
    position: absolute;
    top: calc(100% + 8px);
    left: 50%;
    transform: translateX(-50%);
    background: rgba(34, 34, 34, 0.9);
    color: #fff;
    padding: 5px 10px;
    border-radius: 4px;
    font-size: 11px;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s ease;
    line-height: normal;
  }
  &:hover::before {
    opacity: 1;
  }
`

const Title = styled.h2`
  display: inline-block;
  color: #3377bc;
  font-size: 1.6rem;
  overflow-wrap: anywhere; /* "Education/Experience" is one unbreakable word on narrow phones */
  border-bottom: 1px solid #48c;
  margin: 2rem 0 1.2rem;
  span {
    font-size: 1rem;
  }
`

const SubTitle = styled.h3`
  color: #357;
  font-size: 1.4rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const Section = styled.section`
  display: flex;
  flex-flow: row wrap;
  justify-content: space-between;
  gap: 2rem 1.5rem;
`

const SectionItem = styled.div`
  width: 230px;
  margin-left: 0.5rem;
  @media print {
    margin-left: 0rem;
  }
`

const SectionWideItem = styled.div`
  width: 440px;
  margin-left: 1rem;
  @media print {
    margin-left: 0rem;
  }
`

const InformationWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 3rem;
  align-items: flex-start;
  img {
    min-width: 200px;
    height: 200px;
    border-radius: 50%;
    object-fit: cover;
    overflow: hidden;
    background: linear-gradient(180deg, #eee, #fff);
  }
`

const Information = styled.div`
  display: flex;
  flex-flow: column wrap;
  align-items: flex-start;
  flex: 360px;
  max-width: 500px;
  gap: 1rem;
  h2 {
    margin: 1rem 0 0;
  }
  p {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`

const ItemWrapper = styled.div`
  margin-bottom: 0.5rem;
  @media print {
    break-inside: avoid;
  }
`

const ItemName = styled.p`
  font-size: 1rem;
  margin: 0.5rem 0;
  &::before {
    content: '• ';
  }
`

const ItemDescription = styled.p`
  font-size: 0.75rem;
  white-space: pre-line;
  color: #444;
`

const ExperienceDescription = styled.p`
  font-size: 0.85rem;
  white-space: pre-line;
  margin-bottom: 1.5rem;
  margin-left: 1rem;
  color: #222;
`

const ProjectWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  width: 100%;
  img,
  video {
    width: clamp(min(300px, 100%), 70%, 500px);
    height: auto;
    object-fit: contain;
  }
`

const ProjectItem = styled.div`
  display: flex;
  flex-flow: column wrap;
  flex: 360px;
  max-width: 500px;
  margin-left: 1rem;
  @media print {
    margin-left: 0rem;
  }
`

const ProjectLinks = styled.div`
  display: flex;
  gap: 1rem;
`

function ResumeProfile({ data, lang = 'en' }) {
  const { skills, projects } = data
  const t = labels[lang]
  const toggleLangHref = lang === 'en' ? '/resume/tw' : '/resume/en'

  return (
    <PageWrapper>
      <MyHead title={t.pageTitle} description={t.pageDescription} />

      <IconWrapper>
        <IconItem as={Link} href="/" aria-label={t.backToHome} data-tooltip={t.backToHome}>
          <AiOutlineRollback aria-hidden="true" />
        </IconItem>
        <IconItem as={Link} href={toggleLangHref} aria-label={t.toggleLang} data-tooltip={t.toggleLang}>
          <IoLanguageOutline aria-hidden="true" />
        </IconItem>
        <IconItem
          onClick={() => copyToBoard(window.location.href).catch((err) => console.error('Failed to copy:', err))}
          type="button"
          aria-label={t.copyLink}
          data-tooltip={t.copyLink}
        >
          <AiOutlineCopy aria-hidden="true" />
        </IconItem>
        <IconItem onClick={() => print()} type="button" aria-label={t.printResume} data-tooltip={t.printResume}>
          <AiOutlinePrinter aria-hidden="true" />
        </IconItem>
      </IconWrapper>

      <ProfileWrapper>
        <InformationWrapper>
          <img src={data.avatar} alt={lang === 'en' ? "Benben's avatar" : 'Benben 的大頭照'} />
          <Information>
            <Title>
              {data.englishName}
              <span> （{data.name}） </span>
            </Title>
            <p>{data.about}</p>
            <p>
              <BsTelephone aria-hidden="true" />
              {data.phone}
            </p>
            <a href="mailto:z2266109@gmail.com">
              <AiOutlineMail aria-hidden="true" /> {data.email}
            </a>
            <a href={data.github} target="_blank" rel="noopener noreferrer">
              <p>
                <BsGithub value={{ color: '#333', size: '1.25rem' }} aria-hidden="true" /> {data.github.slice(-10)}
              </p>
            </a>
          </Information>
        </InformationWrapper>

        <Title>{t.skills}</Title>

        <Section>
          <SectionItem>
            <SubTitle>
              AI / ADE
              <SiOpencode aria-hidden="true" />
            </SubTitle>
            {skills.AI.map((e) => (
              <ItemWrapper key={e.name}>
                <ItemName>{e.name}</ItemName>
                <ItemDescription>{e.description}</ItemDescription>
              </ItemWrapper>
            ))}
          </SectionItem>

          <SectionItem>
            <SubTitle>
              HTML/CSS
              <FaCss3Alt aria-hidden="true" />
              <SiHtml5 aria-hidden="true" />
            </SubTitle>
            {skills.HTMLandCSS.map((e) => (
              <ItemWrapper key={e.name}>
                <ItemName>{e.name}</ItemName>
                <ItemDescription>{e.description}</ItemDescription>
              </ItemWrapper>
            ))}
          </SectionItem>

          <SectionItem>
            <SubTitle>
              JavaScript
              <SiJavascript aria-hidden="true" />
              <SiTypescript aria-hidden="true" />
            </SubTitle>
            {skills.JavaScript.map((e) => (
              <ItemWrapper key={e.name}>
                <ItemName>{e.name}</ItemName>
                <ItemDescription>{e.description}</ItemDescription>
              </ItemWrapper>
            ))}
          </SectionItem>

          <SectionItem>
            <SubTitle>
              Framework
              <SiReact aria-hidden="true" />
              <SiVuedotjs aria-hidden="true" />
            </SubTitle>
            {skills.Framework.map((e) => (
              <ItemWrapper key={e.name}>
                <ItemName>{e.name}</ItemName>
                <ItemDescription>{e.description}</ItemDescription>
              </ItemWrapper>
            ))}
          </SectionItem>

          <SectionItem>
            <SubTitle>
              BackEnd
              <SiNodedotjs aria-hidden="true" />
              <SiNetlify aria-hidden="true" />
              <SiMysql aria-hidden="true" />
              <SiSequelize aria-hidden="true" />
            </SubTitle>
            {skills.BackEnd.map((e) => (
              <ItemWrapper key={e.name}>
                <ItemName>{e.name}</ItemName>
                <ItemDescription>{e.description}</ItemDescription>
              </ItemWrapper>
            ))}
          </SectionItem>

          <SectionItem>
            <SubTitle>
              IDE/Tools
              <SiGit aria-hidden="true" />
              <SiVim aria-hidden="true" />
            </SubTitle>
            {skills.other.map((e) => (
              <ItemWrapper key={e.name}>
                <ItemName>{e.name}</ItemName>
                <ItemDescription>{e.description}</ItemDescription>
              </ItemWrapper>
            ))}
          </SectionItem>
        </Section>

        <Title>{t.projects}</Title>

        <Section>
          {projects.map((project, idx) => (
            <ProjectWrapper key={project.name}>
              <ProjectItem>
                <SubTitle>
                  {idx + 1}. {project.name}
                </SubTitle>
                <ItemWrapper>
                  <ProjectLinks>
                    {project.demo ? (
                      <a href={project.demo}>
                        <ItemName>Demo</ItemName>
                      </a>
                    ) : null}
                    {project.repo ? (
                      <a href={project.repo}>
                        <ItemName>Github</ItemName>
                      </a>
                    ) : null}
                    {project.youtube ? (
                      <a href={project.youtube}>
                        <ItemName>Youtube</ItemName>
                      </a>
                    ) : null}
                  </ProjectLinks>
                </ItemWrapper>

                {project.details.map((e) => (
                  <ItemWrapper key={e.name}>
                    <ItemName>{e.name}</ItemName>
                    <ItemDescription>{e.description}</ItemDescription>
                  </ItemWrapper>
                ))}
              </ProjectItem>
              <ProjectMedia image={project.image} video={project.video} width={project.imageWidth} height={project.imageHeight} alt={project.name} />
            </ProjectWrapper>
          ))}
        </Section>

        <Title>{t.experience}</Title>

        <Section>
          <SectionWideItem>
            <SubTitle>Experience</SubTitle>
            {data.experience.map((e) => (
              <ItemWrapper key={e.name}>
                <ItemName>{e.name}</ItemName>
                <ItemDescription>{e.time}</ItemDescription>
                <ExperienceDescription>{e.description}</ExperienceDescription>
              </ItemWrapper>
            ))}
          </SectionWideItem>

          <SectionWideItem>
            <SubTitle>Education</SubTitle>
            {data.education.map((e) => (
              <ItemWrapper key={e.name}>
                <ItemName>{e.name}</ItemName>
                <ItemDescription>{e.time}</ItemDescription>
                <ExperienceDescription>{e.description}</ExperienceDescription>
              </ItemWrapper>
            ))}
          </SectionWideItem>
        </Section>

        <Title>{t.references}</Title>
        <Section>
          <SectionItem>
            <SubTitle>{t.blogs}</SubTitle>
            <ItemWrapper>
              <ItemName>
                <a href="https://benben.me" target="_blank" rel="noopener noreferrer">
                  {t.personalBlog}
                </a>
              </ItemName>
              <ItemDescription>{t.personalBlogDesc}</ItemDescription>
            </ItemWrapper>
            <ItemWrapper>
              <ItemName>
                <a href="https://blog.errorbaker.tw/" target="_blank" rel="noopener noreferrer">
                  {t.collabBlog}
                </a>
              </ItemName>
              <ItemDescription>{t.collabBlogDesc}</ItemDescription>
            </ItemWrapper>
            <ItemWrapper>
              <ItemName>
                <a href="https://ithelp.ithome.com.tw/users/20162883/ironman/9443" target="_blank" rel="noopener noreferrer">
                  {t.ironman}
                </a>
              </ItemName>
              <ItemDescription>{t.ironmanDesc}</ItemDescription>
            </ItemWrapper>
          </SectionItem>
        </Section>
      </ProfileWrapper>
    </PageWrapper>
  )
}

export default ResumeProfile
