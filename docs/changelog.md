## [2025-08-26] - Первичный аудит кода и структуры проекта
### Добавлено
- Документ `docs/changelog.md` с записью об аудите.
- Документ `docs/tasktracker.md` со статусом задач аудита.

### Изменено
- `Entities/Notification.txt`: добавлен тип уведомления `document_shared`.
- `Layout.js`: удалено авто-назначение `internal_role: 'admin'` при отсутствии роли у пользователя.
- `Components/projects/ProjectCard.txt`: унифицированы ссылки на детальную страницу проекта через `project-detail`.

### Исправлено
- Нет. Зафиксированы потенциальные несоответствия для дальнейших правок:
  - Тип уведомления `document_shared` используется в UI, но отсутствует в `Entities/Notification.txt`.
  - Принудительная установка роли `internal_role: 'admin'` при отсутствии значения в `Layout.js`.
  - Разночтения в роутинге (`ProjectDetail` vs `project-detail` в ссылках и `createPageUrl`).
  - Заглушки и NaN-метрики в `Pages/Analytics.txt` и частично фиктивные данные KPI в `Components/analytics/TeamPerformance.txt`.
  - Используются алиасы `@/utils`, `@/integrations/Core`, `@/components/ui/*`; необходимо подтвердить конфиг резолва алиасов и фактические пути.


