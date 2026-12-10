import React from 'react'
import Link from 'next/link'
import MyHead from '../../../components/MyHead'
import ProjectMedia from '../../../components/ProjectMedia'
import { SiGithub } from 'react-icons/si'
import { MdWebAsset } from 'react-icons/md'
import { SingleProjectWrapper, LinksWrapper, StackWrapper } from '../../../shared/styles'

const project = ({ project }) => {
  return (
    <>
      <MyHead title={`${project.title} | Benben 的作品集`} description={project.description} />

      <SingleProjectWrapper>
        <h2>{project.title}</h2>
        <ProjectMedia image={project.image} video={project.video} width={project.imageWidth} height={project.imageHeight} alt={project.title} />

        <LinksWrapper>
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              <p>
                <MdWebAsset aria-hidden="true" />
                Demo
              </p>
            </a>
          ) : null}
          {project.repo ? (
            <a href={project.repo} target="_blank" rel="noopener noreferrer">
              <p>
                <SiGithub aria-hidden="true" />
                GitHub
              </p>
            </a>
          ) : null}
        </LinksWrapper>

        <h3>使用技術：</h3>
        <StackWrapper>
          {project.stack.map((e) => (
            <p key={e.name}>{e.name}</p>
          ))}
        </StackWrapper>

        <h3>簡單說明：</h3>
        <p>{project.description}</p>

        <h3>詳細描述：</h3>
        <p>{project.detail}</p>
        <p>
          <Link href="/projects">🔙 Go back</Link>
        </p>
      </SingleProjectWrapper>
    </>
  )
}

import { projects } from '../../../data/data.tw'

export const getStaticProps = async (context) => {
  const project = projects.find((e) => `${e.id}` === `${context.params.id}`)
  return {
    props: {
      project,
    },
  }
}

export const getStaticPaths = async () => {
  const ids = projects.map((project) => project.id)
  const paths = ids.map((id) => ({
    params: { id: id.toString() },
  }))

  return {
    paths,
    fallback: false,
  }
}

export default project
