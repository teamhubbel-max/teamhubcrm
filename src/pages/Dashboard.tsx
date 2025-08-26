import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Добро пожаловать в HermesTeam!</CardTitle>
        </CardHeader>
        <CardContent>
          <div>Это минимальная сборка для запуска приложения. Подразделы будут подключены на следующих этапах.</div>
        </CardContent>
      </Card>
    </div>
  )
}


