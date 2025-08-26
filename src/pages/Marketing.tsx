import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Marketing() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Маркетинг</CardTitle>
        </CardHeader>
        <CardContent>
          <div>Анализ конкурентов и календарь публикаций будут добавлены позднее.</div>
        </CardContent>
      </Card>
    </div>
  )
}


