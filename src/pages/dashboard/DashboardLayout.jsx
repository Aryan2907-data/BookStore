import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import { Container } from '../../components/ui'

const DashboardLayout = () => (
  <Container className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10">
    <Sidebar />
    <div className="min-w-0"><Outlet /></div>
  </Container>
)

export default DashboardLayout
