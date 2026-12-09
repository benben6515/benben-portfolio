import React from 'react'
import MyHead from '../components/MyHead'
import ProjectList from '../components/ProjectList'
import { Wrapper } from '../shared/styles'
import { projects as data } from '../data/data.tw'

function projects({ data }) {
  return (
    <Wrapper>
      <MyHead
        title="Benben 的作品集"
        description="Benben 的 side projects：React / Redux、Vue、Socket.io、Notion 工具等前端作品，含作品說明、使用技術與原始碼連結。"
      />
      <h2>這邊是我的作品集</h2>
      <p>{`here are my projects :)`}</p>
      <ProjectList projects={data} />
    </Wrapper>
  )
}

export default projects

export const getStaticProps = async () => {
  return {
    props: { data },
  }
}
