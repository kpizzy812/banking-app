/**
 * Dropdown Component
 *
 * Компонент выбора из списка опций:
 * - Открывает модальное окно снизу с опциями
 * - Поддерживает поиск
 * - Single/Multiple selection (пока только single)
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  ViewStyle,
  Pressable,
} from 'react-native';
import { Icon, IconName } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';
import { SearchInput } from './SearchInput';

export interface DropdownOption {
  label: string;
  value: string;
  icon?: IconName;
}

export interface DropdownProps {
  /** Заголовок поля */
  label?: string;
  /** Placeholder когда ничего не выбрано */
  placeholder?: string;
  /** Список опций */
  options: DropdownOption[];
  /** Выбранное значение */
  value?: string;
  /** Callback при выборе */
  onSelect?: (value: string) => void;
  /** Текст ошибки */
  errorText?: string;
  /** Текст подсказки */
  helperText?: string;
  /** Иконка слева */
  iconLeft?: IconName;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Обязательное поле */
  required?: boolean;
  /** Заблокировано */
  disabled?: boolean;
  /** Включить поиск */
  searchable?: boolean;
}

export const Dropdown: React.FC<DropdownProps> = ({
  label,
  placeholder = 'Выберите...',
  options,
  value,
  onSelect,
  errorText,
  helperText,
  iconLeft,
  style,
  required = false,
  disabled = false,
  searchable = false,
}) => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const hasError = !!errorText;

  // Находим выбранную опцию
  const selectedOption = options.find((opt) => opt.value === value);

  // Фильтруем опции по поисковому запросу
  const filteredOptions = searchable && searchQuery
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : options;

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

  const handleSelect = (optionValue: string) => {
    onSelect?.(optionValue);
    setIsOpen(false);
    setSearchQuery('');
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

      {/* Dropdown Trigger */}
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
          theme.shadows.sm,
        ]}
        activeOpacity={0.7}
      >
        {/* Left Icon */}
        {iconLeft && (
          <View style={styles.iconLeft}>
            <Icon name={iconLeft} size={20} color={getIconColor()} />
          </View>
        )}

        {/* Selected Option Icon */}
        {selectedOption?.icon && !iconLeft && (
          <View style={styles.iconLeft}>
            <Icon name={selectedOption.icon} size={20} color={theme.colors.text} />
          </View>
        )}

        {/* Label */}
        <Text
          style={[
            theme.typography.bodyRegular,
            styles.triggerText,
            {
              color: selectedOption
                ? theme.colors.text
                : theme.colors.textTertiary,
            },
            disabled && { color: theme.colors.textTertiary },
          ]}
          numberOfLines={1}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </Text>

        {/* Chevron or Lock Icon */}
        <View style={styles.iconRight}>
          <Icon
            name={disabled ? 'lock' : (isOpen ? 'chevron-up' : 'chevron-down')}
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

      {/* Modal with Options */}
      <Modal
        visible={isOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setIsOpen(false)}
        >
          <Pressable
            style={[
              styles.modalContent,
              { backgroundColor: theme.colors.surface },
            ]}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
                {label || 'Выберите'}
              </Text>
              <TouchableOpacity
                onPress={() => setIsOpen(false)}
                style={styles.closeButton}
              >
                <Icon name="close" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>

            {/* Search */}
            {searchable && (
              <View style={styles.searchContainer}>
                <SearchInput
                  placeholder="Поиск..."
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  autoFocus
                />
              </View>
            )}

            {/* Options List */}
            <FlatList
              data={filteredOptions}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.option,
                    item.value === value && {
                      backgroundColor: theme.colors.primaryLight,
                    },
                  ]}
                  onPress={() => handleSelect(item.value)}
                  activeOpacity={0.7}
                >
                  {item.icon && (
                    <Icon
                      name={item.icon}
                      size={24}
                      color={
                        item.value === value
                          ? theme.colors.primary
                          : theme.colors.text
                      }
                      style={{ marginRight: SPACING[3] }}
                    />
                  )}
                  <Text
                    style={[
                      theme.typography.bodyRegular,
                      {
                        color:
                          item.value === value
                            ? theme.colors.primary
                            : theme.colors.text,
                      },
                      styles.optionText,
                    ]}
                  >
                    {item.label}
                  </Text>
                  {item.value === value && (
                    <Icon
                      name="checkmark"
                      size={24}
                      color={theme.colors.primary}
                    />
                  )}
                </TouchableOpacity>
              )}
              ListEmptyComponent={
                <View style={styles.emptyState}>
                  <Text
                    style={[
                      theme.typography.bodyRegular,
                      { color: theme.colors.textSecondary },
                    ]}
                  >
                    Ничего не найдено
                  </Text>
                </View>
              }
              style={styles.optionsList}
              showsVerticalScrollIndicator={false}
            />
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
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    paddingBottom: SPACING[6],
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING[4],
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  closeButton: {
    padding: SPACING[2],
  },
  searchContainer: {
    padding: SPACING[4],
    paddingBottom: 0,
  },
  optionsList: {
    paddingHorizontal: SPACING[2],
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING[3],
    paddingHorizontal: SPACING[4],
    borderRadius: 12,
    marginVertical: SPACING[1],
  },
  optionText: {
    flex: 1,
  },
  emptyState: {
    padding: SPACING[8],
    alignItems: 'center',
  },
});
