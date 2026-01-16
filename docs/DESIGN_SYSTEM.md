# Banking App - Дизайн-система

Полноценная дизайн-система для мобильного банковского приложения на React Native + Expo.

## 📋 Содержание

- [Foundation](#foundation)
  - [Цвета](#цвета)
  - [Типографика](#типографика)
  - [Spacing](#spacing)
  - [Shadows](#shadows)
  - [Border Radius](#border-radius)
  - [Иконки](#иконки)
- [Компоненты](#компоненты)
- [Темы](#темы)
- [Анимации](#анимации)
- [Do's and Don'ts](#dos-and-donts)

---

## Foundation

### Цвета

#### Primary (Основной) - 10 оттенков
Синий цвет для основных элементов интерфейса.
- `50`: `#E8EEF8` - Самый светлый
- `100`: `#C2D5F0`
- `200`: `#9BBCE8`
- `300`: `#74A3E0`
- `400`: `#4D8AD8`
- `500`: `#1F51BA` (базовый)
- `600`: `#1A45A0`
- `700`: `#153986`
- `800`: `#102D6C`
- `900`: `#0B2152` - Самый темный

#### Secondary (Вторичный) - 10 оттенков
Оранжевый/золотой для акцентов.
- `50`: `#FFF3E0`
- `100`: `#FFE0B2`
- `200`: `#FFCC80`
- `300`: `#FFB74D`
- `400`: `#FFA726`
- `500`: `#FF9800` (базовый)
- `600`: `#FB8C00`
- `700`: `#F57C00`
- `800`: `#EF6C00`
- `900`: `#E65100`

#### Neutral (Нейтральный) - 12 оттенков
Градации серого для текста, фонов и границ.
- `0`: `#FFFFFF` (белый)
- `50`: `#FAFAFA`
- `100`: `#F5F5F5`
- `200`: `#EEEEEE`
- `300`: `#E0E0E0`
- `400`: `#BDBDBD`
- `500`: `#9E9E9E`
- `600`: `#757575`
- `700`: `#616161`
- `800`: `#424242`
- `900`: `#212121`
- `1000`: `#000000` (черный)

#### Semantic Colors
Цвета для обратной связи пользователю.

**Success (Успех)** - 5 оттенков:
- `50`: `#E8F5E9`
- `100`: `#C8E6C9`
- `200`: `#A5D6A7`
- `300`: `#81C784`
- `500`: `#4CAF50` (базовый)

**Warning (Предупреждение)** - 5 оттенков:
- `50`: `#FFF3E0`
- `100`: `#FFE0B2`
- `200`: `#FFCC80`
- `300`: `#FFB74D`
- `500`: `#FF9800` (базовый)

**Error (Ошибка)** - 5 оттенков:
- `50`: `#FFEBEE`
- `100`: `#FFCDD2`
- `200`: `#EF9A9A`
- `300`: `#E57373`
- `500`: `#F44336` (базовый)

**Info (Информация)** - 5 оттенков:
- `50`: `#E3F2FD`
- `100`: `#BBDEFB`
- `200`: `#90CAF9`
- `300`: `#64B5F6`
- `500`: `#2196F3` (базовый)

### Типографика

#### Модульная шкала
- `xs`: 12px
- `sm`: 14px
- `base`: 16px
- `lg`: 18px
- `xl`: 20px
- `2xl`: 24px
- `3xl`: 30px
- `4xl`: 36px
- `5xl`: 48px

#### Текстовые стили

**Display**
- Size: 48px
- Weight: 700 (Bold)
- Line height: 56px
- Letter spacing: -1px
- Использование: Крупные суммы денег

**Heading 1**
- Size: 30px
- Weight: 700 (Bold)
- Line height: 38px
- Letter spacing: -0.5px
- Использование: Заголовки экранов

**Heading 2**
- Size: 24px
- Weight: 600 (Semibold)
- Line height: 32px
- Letter spacing: 0px
- Использование: Подзаголовки секций

**Heading 3**
- Size: 20px
- Weight: 600 (Semibold)
- Line height: 28px
- Letter spacing: 0px
- Использование: Заголовки карточек

**Heading 4**
- Size: 18px
- Weight: 600 (Semibold)
- Line height: 26px
- Letter spacing: 0px
- Использование: Подзаголовки в карточках

**Body Large**
- Size: 18px
- Weight: 400 (Regular)
- Line height: 26px
- Letter spacing: 0px
- Использование: Крупный основной текст

**Body Regular**
- Size: 16px
- Weight: 400 (Regular)
- Line height: 24px
- Letter spacing: 0px
- Использование: Основной текст приложения

**Body Small**
- Size: 14px
- Weight: 400 (Regular)
- Line height: 20px
- Letter spacing: 0px
- Использование: Вторичный текст

**Caption**
- Size: 12px
- Weight: 400 (Regular)
- Line height: 16px
- Letter spacing: 0.5px
- Использование: Подписи, мета-информация

**Overline**
- Size: 12px
- Weight: 600 (Semibold)
- Line height: 16px
- Letter spacing: 1px
- Text transform: uppercase
- Использование: Лейблы, заголовки секций

### Spacing

Система интервалов на основе 4px:
- `0`: 0px
- `1`: 4px
- `2`: 8px
- `3`: 12px
- `4`: 16px
- `5`: 20px
- `6`: 24px
- `7`: 28px
- `8`: 32px
- `10`: 40px
- `12`: 48px
- `16`: 64px
- `20`: 80px
- `24`: 96px

### Shadows

4 уровня elevation:

**Small (sm)**
```typescript
shadowColor: '#000',
shadowOffset: { width: 0, height: 1 },
shadowOpacity: 0.05,
shadowRadius: 2,
elevation: 2,
```

**Medium (md)**
```typescript
shadowColor: '#000',
shadowOffset: { width: 0, height: 2 },
shadowOpacity: 0.08,
shadowRadius: 4,
elevation: 4,
```

**Large (lg)**
```typescript
shadowColor: '#000',
shadowOffset: { width: 0, height: 4 },
shadowOpacity: 0.12,
shadowRadius: 8,
elevation: 8,
```

**Extra Large (xl)**
```typescript
shadowColor: '#000',
shadowOffset: { width: 0, height: 8 },
shadowOpacity: 0.16,
shadowRadius: 16,
elevation: 16,
```

### Border Radius

- `small`: 4px - Мелкие элементы (badges, chips)
- `medium`: 8px - Кнопки, inputs
- `large`: 16px - Карточки, модальные окна
- `full`: 9999px - Круглые элементы (аватары, иконки)

### Иконки

Более 30 иконок из библиотеки Ionicons:

**Навигация**
- `home` - Главная
- `transactions` - Операции
- `cards` - Карты
- `payments` - Платежи
- `profile` - Профиль

**Действия**
- `send` - Отправить
- `receive` - Получить
- `scan` - Сканировать
- `add` - Добавить
- `remove` - Удалить
- `edit` - Редактировать
- `share` - Поделиться
- `download` - Скачать
- `refresh` - Обновить

**Статусы**
- `success` / `checkmark-circle` - Успех
- `error` / `close-circle` - Ошибка
- `warning` - Предупреждение
- `info` / `information-circle` - Информация

**Финансы**
- `cash` - Наличные
- `card` - Карта
- `wallet` - Кошелек
- `trending-up` - Рост
- `trending-down` - Падение
- `chart-line` - График

**UI Элементы**
- `chevron-forward` / `chevron-back` - Навигация
- `chevron-up` / `chevron-down` - Раскрытие
- `filter` - Фильтры
- `search` - Поиск
- `settings` - Настройки
- `notifications` - Уведомления
- `eye` / `eye-off` - Показать/скрыть

---

## Компоненты

### Buttons (Кнопки)

**Варианты**:
- `primary` - Основные действия
- `secondary` - Вторичные действия
- `tertiary` - Текстовые кнопки
- `destructive` - Опасные действия

**Размеры**:
- `small` - 36px высота
- `medium` - 48px высота
- `large` - 56px высота

**Состояния**:
- Default
- Pressed (scale 0.97)
- Disabled (opacity 0.5)
- Loading (spinner)

**Анимации**:
- Scale animation при нажатии
- Haptic feedback

### Inputs (Поля ввода)

**Типы**:
- `TextInput` - Обычный текст
- `PasswordInput` - Пароль с показом/скрытием
- `NumberInput` - Только цифры
- `SearchInput` - С иконкой поиска
- `AmountInput` - Крупные цифры для сумм
- `Dropdown` - Выпадающий список
- `DatePicker` - Выбор даты

**Состояния**:
- Default
- Focused (border highlight)
- Error (красная граница)
- Disabled (opacity 0.5)

### Navigation

**TopBar**
- Заголовок
- Кнопка назад (опционально)
- Правое действие (опционально)

**Bottom Tabs**
- 5 табов
- Активное состояние (primary color)
- Неактивное состояние (tertiary color)
- Анимация переключения

**Tabs** (внутри экрана)
- Переключение между вкладками
- Индикатор активной вкладки
- Анимация скольжения

### Cards (Карточки)

**AccountCard**
- Градиентный фон
- Баланс крупным шрифтом
- Номер счёта
- Press animation

**TransactionCard**
- Иконка категории
- Мерчант/описание
- Сумма (+ для доходов, - для расходов)
- Дата
- Press animation

**QuickActionCard**
- Иконка действия
- Название
- Цветной фон иконки
- Press animation

### Containers

**BottomSheet**
- Slide up animation
- Backdrop затемнение
- Swipe to dismiss
- Snap points

**Modal**
- Scale + fade animation
- Backdrop затемнение
- Кнопки действий
- Dismissable

### Feedback

**Toast**
- 4 типа: success, error, warning, info
- Slide in from top
- Auto-hide
- Haptic feedback

**Alert**
- Inline уведомления
- 4 типа с иконками
- Dismissable

**EmptyState**
- Иконка
- Заголовок
- Описание
- Действие (опционально)

**Loading**
- Spinner - для точечной загрузки
- Skeleton - для загрузки контента

### Charts (Графики)

**LineChart**
- Линейный график
- Grid опционально
- Точки на графике
- Анимация появления
- Tooltip при клике

**DonutChart**
- Круговая диаграмма
- Центральное значение
- Легенда
- Анимация заполнения

### Fintech Specific

**Numpad**
- 0-9 цифры
- Decimal point
- Backspace
- Haptic feedback на каждую кнопку

---

## Темы

### Светлая тема (Light)
- Background: `#FFFFFF`
- Surface: `#F5F5F5`
- Text: `#212121`
- Text Secondary: `#616161`
- Text Tertiary: `#9E9E9E`
- Border: `#E0E0E0`

### Тёмная тема (Dark)
- Background: `#000000`
- Surface: `#1E1E1E`
- Text: `#FFFFFF`
- Text Secondary: `#B0B0B0`
- Text Tertiary: `#707070`
- Border: `#2A2A2A`

**Важно**: Тёмная тема - это не просто инверсия цветов. Она разработана с учетом:
- Правильного контраста для читаемости
- OLED-дружественных чёрных цветов
- Меньшей яркости для глаз в темноте
- Сохранения иерархии элементов

---

## Анимации

### Микровзаимодействия (15+)

1. **Button Press** - Scale 0.97 + haptic
2. **Card Press** - Scale 0.97 + haptic
3. **Switch Toggle** - Slide + color interpolation + haptic
4. **BottomSheet** - Slide up/down + backdrop fade + swipe gesture
5. **Modal** - Scale + fade + backdrop fade
6. **Toast** - Slide in/out from top + fade + haptic
7. **Transfer Success** - Checkmark scale + container fade in
8. **Tab Switch** - Color transition + icon scale
9. **Input Focus** - Border color transition
10. **Loading Spinner** - Rotation animation
11. **Pull to Refresh** - Spinner + haptic
12. **Skeleton** - Shimmer effect
13. **Chart Appearance** - Path draw animation
14. **Amount Input** - Number fade in/out
15. **Alert Banner** - Slide in from top

### Timing

- **Fast**: 150ms - Мгновенная обратная связь
- **Normal**: 250ms - Стандартные переходы
- **Slow**: 350ms - Сложные анимации

### Easing

- **Spring** - Для bounce эффектов (buttons, cards)
- **Bezier (0.25, 0.1, 0.25, 1)** - Для плавных переходов (modals, sheets)
- **Linear** - Для вращений (spinners)

---

## Do's and Don'ts

### ✅ Do's (Правильно)

#### Цвета
✅ Используйте primary для основных действий
✅ Используйте semantic цвета по назначению (success для успеха, error для ошибок)
✅ Соблюдайте контраст минимум 4.5:1 для текста
✅ Тестируйте в обеих темах (light и dark)

#### Типографика
✅ Используйте иерархию заголовков (H1 > H2 > H3 > H4)
✅ Display только для крупных сумм денег
✅ Body Regular для основного текста
✅ Caption для мета-информации

#### Spacing
✅ Используйте систему 4px grid
✅ Используйте предопределённые значения из SPACING
✅ Поддерживайте визуальный ритм через spacing

#### Компоненты
✅ Используйте существующие компоненты
✅ Добавляйте haptic feedback для важных действий
✅ Используйте loading состояния для async операций
✅ Показывайте empty states когда нет данных

#### Анимации
✅ Используйте анимации для улучшения UX
✅ Haptic feedback при нажатиях
✅ Spring анимации для естественности
✅ Соблюдайте timing (fast/normal/slow)

### ❌ Don'ts (Неправильно)

#### Цвета
❌ Не используйте random цвета вне палитры
❌ Не используйте error цвет для обычных элементов
❌ Не забывайте про контраст (особенно в dark теме)
❌ Не используйте чистый #000000 или #FFFFFF для текста

#### Типографика
❌ Не используйте Display для обычного текста
❌ Не пропускайте уровни заголовков (H1 → H3)
❌ Не используйте слишком много весов шрифтов
❌ Не делайте текст слишком мелким (< 12px)

#### Spacing
❌ Не используйте произвольные значения (5px, 13px, 27px)
❌ Не делайте spacing слишком плотным
❌ Не забывайте про padding в карточках
❌ Не используйте отрицательные margins без причины

#### Компоненты
❌ Не создавайте custom компоненты если есть готовые
❌ Не забывайте про disabled состояния
❌ Не пропускайте error handling
❌ Не игнорируйте empty states

#### Анимации
❌ Не делайте анимации слишком медленными (> 500ms)
❌ Не используйте слишком много анимаций сразу
❌ Не забывайте про reduced motion accessibility
❌ Не анимируйте критичные действия (например, платежи)

---

## Примеры использования

### Button

```tsx
import { Button } from '@/components/ui/buttons/Button';

// Primary button
<Button
  variant="primary"
  size="large"
  onPress={() => console.log('Pressed')}
>
  Перевести деньги
</Button>

// Secondary button with icon
<Button
  variant="secondary"
  size="medium"
  iconLeft="add"
  onPress={() => console.log('Add')}
>
  Добавить карту
</Button>

// Loading state
<Button
  variant="primary"
  size="large"
  loading={true}
  onPress={() => {}}
>
  Отправка...
</Button>
```

### TextInput

```tsx
import { TextInput } from '@/components/ui/inputs/TextInput';

<TextInput
  label="Email"
  value={email}
  onChangeText={setEmail}
  placeholder="example@email.com"
  keyboardType="email-address"
  error={emailError}
  helperText="Введите корректный email"
/>
```

### AmountInput

```tsx
import { AmountInput } from '@/components/ui/inputs/AmountInput';

<AmountInput
  value={amount}
  onChangeText={setAmount}
  placeholder="0"
  currency="₽"
/>
```

### Toast

```tsx
import { Toast } from '@/components/ui/feedback/Toast';

<Toast
  type="success"
  title="Успешно!"
  message="Перевод выполнен"
  visible={showToast}
  onHide={() => setShowToast(false)}
  duration={3000}
/>
```

---

## Заключение

Эта дизайн-система обеспечивает:
- **Консистентность** - Единый визуальный язык
- **Гибкость** - Легко создавать новые экраны
- **Доступность** - Контраст, размеры, читаемость
- **Производительность** - Оптимизированные анимации
- **Maintainability** - Структурированный код

Все компоненты полностью типизированы с TypeScript и готовы к использованию.
