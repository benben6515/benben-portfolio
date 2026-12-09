import React from 'react'
import Link from 'next/link'
import ProjectMedia from './ProjectMedia'
import { StyledProjectItem } from '../shared/styles'

function ProjectItem({ project }) {
  return (
    <Link href={`/projects/${project.id}`}>
      <StyledProjectItem>
        <h3>{project.title} &rarr;</h3>
        <p>{project.description}</p>
        <ProjectMedia image={project.image} video={project.video} width={project.imageWidth} height={project.imageHeight} alt="" />
      </StyledProjectItem>
    </Link>
  )
}

export default ProjectItem
