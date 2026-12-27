import { Fragment } from 'react'
import { delay, order } from '../components/anim'
import { Icon, type IconName } from '../components/Icon'
import { Title } from '../components/Title'
import './Stack.css'

const stacks: { icon: IconName; name: string; items: string[]; note: string }[] = [
  { icon: 'code', name: 'Frontend', items: ['React 19 · TypeScript', 'Vite'], note: 'S3 + CloudFront 정적 배포' },
  { icon: 'database', name: 'Backend', items: ['Java 25 · Spring Boot 4', 'MySQL · Flyway'], note: '세션 인증 · 테스트 컨테이너' },
  { icon: 'cloud', name: 'Infra', items: ['AWS EC2 · Docker Compose', 'Caddy · Route 53 · SES'], note: 'Terraform · GitHub Actions CI/CD' },
  { icon: 'chat', name: 'AI', items: ['Claude API (Haiku)', '주간 코멘트 · 응원 메시지'], note: '금지어 필터 · 실패 시 기본 문구' },
]

const pipeline = ['main에 push', 'GHCR에 arm64 이미지', 'SSM으로 EC2 배포', '상태 확인', '실패하면 이전 이미지로 롤백']

export function Stack() {
  return (
    <div className="box">
      <p className="kick a">만든 방법</p>
      <Title>직접 만들고, 직접 배포해 운영합니다</Title>
      <div className="g4">
        {stacks.map((stack, i) => (
          <article key={stack.name} className="card tech a" style={delay(60 + i * 50)}>
            <div className="top" />
            <Icon name={stack.icon} />
            <h3>{stack.name}</h3>
            <ul>
              {stack.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{stack.note}</p>
          </article>
        ))}
      </div>
      <div className="card pipe a" style={delay(280)}>
        <strong>배포 흐름</strong>
        {pipeline.map((name, i) => (
          <Fragment key={name}>
            {i > 0 && <i>→</i>}
            <span style={order(i)}>{name}</span>
          </Fragment>
        ))}
      </div>
    </div>
  )
}
