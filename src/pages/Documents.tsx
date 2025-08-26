import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Documents() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Документы</CardTitle>
        </CardHeader>
        <CardContent>
          <div>Редактор и дерево документов подключим на следующем шаге.</div>
        </CardContent>
      </Card>
    </div>
  )
}


