import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function Projects() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Проекты</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>Список проектов будет подключен к мок-сервису на следующем шаге.</div>
            <Button>Создать проект</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


