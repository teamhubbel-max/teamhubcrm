import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useSearchParams } from 'react-router-dom'

export default function ProjectDetail() {
  const [params] = useSearchParams()
  const projectId = params.get('projectId')
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Проект {projectId}</CardTitle>
        </CardHeader>
        <CardContent>
          <div>Детальная страница проекта (минимальный шаблон для запуска).</div>
        </CardContent>
      </Card>
    </div>
  )
}


