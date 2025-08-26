import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Tasks() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Задачи</CardTitle>
        </CardHeader>
        <CardContent>
          <div>Матрица задач будет подключена позже. Пока — заглушка.</div>
        </CardContent>
      </Card>
    </div>
  )
}


