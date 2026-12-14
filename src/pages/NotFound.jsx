import React from 'react'
import { Container, EmptyState } from '../components/ui'
import { BookOpen } from '../components/icons'

const NotFound = () => (
  <Container className="py-16">
    <EmptyState icon={BookOpen} title="Page not found" text="The page you are looking for does not exist." action={{ to: '/', label: 'Go to Home' }} secondary={{ to: '/books', label: 'Browse Books' }} />
  </Container>
)

export default NotFound
