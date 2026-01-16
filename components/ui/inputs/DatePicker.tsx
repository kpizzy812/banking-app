/**
 * DatePicker Component
 *
 * Компонент выбора даты:
 * - Использует платформенный Date Picker
 * - Форматирование даты
 * - Min/Max ограничения
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Platform,
  StyleSheet,
  ViewStyle,
  Pressable,
} from 'react-native';
import { Icon } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';
import { Button } from '../buttons/Button';

export interface DatePickerProps {
  /** Заголовок поля */
  label?: string;
  /** Placeholder когда дата не выбрана */
  placeholder?: string;
  /** Выбранная дата */
  value?: Date;
  /** Callback при выборе даты */
  onSelect?: (date: Date) => void;
  /** Текст ошибки */
  errorText?: string;
  /** Текст подсказки */
  helperText?: string;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Обязательное поле */
  required?: boolean;
  /** Заблокировано */
  disabled?: boolean;
  /** Минимальная дата */
  minDate?: Date;
  /** Максимальная дата */
  maxDate?: Date;
  /** Формат отображения даты */
  dateFormat?: 'short' | 'long';
}

export const DatePicker: React.FC<DatePickerProps> = ({
  label,
  placeholder = 'Выберите дату',
  value,
  onSelect,
  errorText,
  helperText,
  style,
  required = false,
  disabled = false,
  minDate,
  maxDate,
  dateFormat = 'short',
}) => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [tempDate, setTempDate] = useState<Date>(value || new Date());

  const hasError = !!errorText;

  // Форматирование даты
  const formatDate = (date: Date): string => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();

    if (dateFormat === 'long') {
      const monthNames = [
        'января',
        'февраля',
        'марта',
        'апреля',
        'мая',
        'июня',
        'июля',
        'августа',
        'сентября',
        'октября',
        'ноября',
        'декабря',
      ];
      return `${day} ${monthNames[date.getMonth()]} ${year}`;
    }

    return `${day}.${month}.${year}`;
  };

  // Определяем цвет границы
  const getBorderColor = () => {
    if (hasError) return theme.colors.error;
    if (isOpen) return theme.colors.primary;
    return theme.colors.border;
  };

  // Определяем цвет иконок
  const getIconColor = () => {
    if (hasError) return theme.colors.error;
    if (disabled) return theme.colors.textTertiary;
    return theme.colors.textSecondary;
  };

  const handleConfirm = () => {
    onSelect?.(tempDate);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setTempDate(value || new Date());
    setIsOpen(false);
  };

  // Генерация календарных дат для текущего месяца
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];

    // Добавляем пустые ячейки для выравнивания
    for (let i = 0; i < (startDayOfWeek === 0 ? 6 : startDayOfWeek - 1); i++) {
      days.push(null);
    }

    // Добавляем дни месяца
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const days = getDaysInMonth(tempDate);
  const monthNames = [
    'Январь',
    'Февраль',
    'Март',
    'Апрель',
    'Май',
    'Июнь',
    'Июль',
    'Август',
    'Сентябрь',
    'Октябрь',
    'Ноябрь',
    'Декабрь',
  ];

  const changeMonth = (delta: number) => {
    const newDate = new Date(tempDate);
    newDate.setMonth(tempDate.getMonth() + delta);
    setTempDate(newDate);
  };

  const isDateDisabled = (date: Date | null): boolean => {
    if (!date) return true;
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  };

  const isSameDay = (date1: Date | null, date2: Date | null): boolean => {
    if (!date1 || !date2) return false;
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  };

  return (
    <View style={[styles.container, style]}>
      {/* Label */}
      {label && (
        <View style={styles.labelContainer}>
          <Text style={[theme.typography.bodySmall, { color: theme.colors.text }]}>
            {label}
          </Text>
          {required && (
            <Text style={[theme.typography.bodySmall, { color: theme.colors.error }]}>
              {' '}*
            </Text>
          )}
        </View>
      )}

      {/* Date Trigger */}
      <TouchableOpacity
        onPress={() => !disabled && setIsOpen(true)}
        disabled={disabled}
        style={[
          styles.trigger,
          {
            borderColor: getBorderColor(),
            backgroundColor: disabled
              ? theme.colors.disabled
              : theme.colors.surface,
          },
          isOpen && theme.shadows.sm,
        ]}
        activeOpacity={0.7}
      >
        {/* Calendar Icon */}
        <View style={styles.iconLeft}>
          <Icon name="calendar" size={20} color={getIconColor()} />
        </View>

        {/* Date Label */}
        <Text
          style={[
            theme.typography.bodyRegular,
            styles.triggerText,
            {
              color: value ? theme.colors.text : theme.colors.textTertiary,
            },
            disabled && { color: theme.colors.textTertiary },
          ]}
        >
          {value ? formatDate(value) : placeholder}
        </Text>

        {/* Chevron Icon */}
        <View style={styles.iconRight}>
          <Icon
            name={isOpen ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={getIconColor()}
          />
        </View>
      </TouchableOpacity>

      {/* Helper or Error Text */}
      {(helperText || errorText) && (
        <Text
          style={[
            theme.typography.caption,
            styles.helperText,
            {
              color: hasError ? theme.colors.error : theme.colors.textSecondary,
            },
          ]}
        >
          {errorText || helperText}
        </Text>
      )}

      {/* Modal with Calendar */}
      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={handleCancel}
      >
        <Pressable style={styles.modalOverlay} onPress={handleCancel}>
          <Pressable
            style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Header with Month/Year Navigation */}
            <View style={styles.calendarHeader}>
              <TouchableOpacity
                onPress={() => changeMonth(-1)}
                style={styles.navButton}
              >
                <Icon name="chevron-back" size={24} color={theme.colors.text} />
              </TouchableOpacity>

              <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
                {monthNames[tempDate.getMonth()]} {tempDate.getFullYear()}
              </Text>

              <TouchableOpacity
                onPress={() => changeMonth(1)}
                style={styles.navButton}
              >
                <Icon name="chevron-forward" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>

            {/* Day Names */}
            <View style={styles.dayNames}>
              {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((day) => (
                <Text
                  key={day}
                  style={[
                    theme.typography.caption,
                    styles.dayName,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  {day}
                </Text>
              ))}
            </View>

            {/* Calendar Grid */}
            <View style={styles.calendarGrid}>
              {days.map((day, index) => {
                const isSelected = isSameDay(day, value || null);
                const isToday = isSameDay(day, new Date());
                const disabled = isDateDisabled(day);

                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.dayCell,
                      isSelected && {
                        backgroundColor: theme.colors.primary,
                      },
                      isToday &&
                        !isSelected && {
                          borderWidth: 1,
                          borderColor: theme.colors.primary,
                        },
                    ]}
                    onPress={() => {
                      if (day && !disabled) {
                        setTempDate(day);
                      }
                    }}
                    disabled={!day || disabled}
                  >
                    {day && (
                      <Text
                        style={[
                          theme.typography.bodyRegular,
                          {
                            color: isSelected
                              ? theme.colors.textOnPrimary
                              : disabled
                              ? theme.colors.textTertiary
                              : theme.colors.text,
                          },
                        ]}
                      >
                        {day.getDate()}
                      </Text>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Action Buttons */}
            <View style={styles.actions}>
              <Button
                title="Отмена"
                variant="tertiary"
                onPress={handleCancel}
                style={{ flex: 1, marginRight: SPACING[2] }}
              />
              <Button
                title="Выбрать"
                variant="primary"
                onPress={handleConfirm}
                style={{ flex: 1, marginLeft: SPACING[2] }}
              />
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelContainer: {
    flexDirection: 'row',
    marginBottom: SPACING[2],
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: SPACING[3],
  },
  triggerText: {
    flex: 1,
  },
  iconLeft: {
    marginRight: SPACING[2],
  },
  iconRight: {
    marginLeft: SPACING[2],
  },
  helperText: {
    marginTop: SPACING[1],
    marginLeft: SPACING[3],
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING[4],
  },
  modalContent: {
    borderRadius: 24,
    padding: SPACING[4],
    width: '100%',
    maxWidth: 400,
  },
  calendarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING[4],
  },
  navButton: {
    padding: SPACING[2],
  },
  dayNames: {
    flexDirection: 'row',
    marginBottom: SPACING[2],
  },
  dayName: {
    flex: 1,
    textAlign: 'center',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING[4],
  },
  dayCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  actions: {
    flexDirection: 'row',
  },
});
