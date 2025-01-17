import Entypo from '@expo/vector-icons/Entypo';
import { SymbolWeight } from 'expo-symbols';
import React from 'react';
import { OpaqueColorValue, StyleProp, ViewStyle } from 'react-native';

// Add your SF Symbol to Entypo mappings here.
const MAPPING = {
  'house.fill': 'home',
  'list.dash': 'list',
  'paperplane.fill': 'paper-plane',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'heart.fill': 'heart',
  'star.fill': 'star',
  'magnifyingglass': 'magnifying-glass',
  'location.fill': 'location-pin',
  'bell.fill': 'bell',
  'person.fill': 'user',
  'gear': 'cog',
  'trash.fill': 'trash',
  'arrow.clockwise': 'cycle',
  'arrow.counterclockwise': 'loop',
  'square.and.arrow.up': 'upload',
  'square.and.arrow.down': 'download',
  'square.and.pencil': 'edit',
  'link': 'link',
  'info.circle.fill': 'info-with-circle',
  'exclamationmark.circle.fill': 'warning',
  'questionmark.circle.fill': 'help-with-circle',
  'plus.circle.fill': 'plus',
  'minus.circle.fill': 'minus',
  'xmark.circle.fill': 'circle-with-cross',
  'checkmark.circle.fill': 'check',
  'arrow.left': 'arrow-left',
  'arrow.right': 'arrow-right',
  'arrow.up': 'arrow-up',
  'arrow.down': 'arrow-down',
  'mic.fill': 'mic',
  'camera.fill': 'camera',
  'photo': 'image',
  'video.fill': 'video',
  'phone.fill': 'phone',
  'envelope.fill': 'email',
  'message.fill': 'chat',
  'bubble.left.fill': 'message',
  'bubble.right.fill': 'reply',
  'book.fill': 'book',
  'bookmark.fill': 'bookmark',
  'tag.fill': 'tag',
  'cart.fill': 'shop',
  'creditcard.fill': 'credit-card',
  'clock.fill': 'clock',
  'alarm.fill': 'alarm',
  'stopwatch.fill': 'stopwatch',
  'timer': 'stopwatch',
  'map.fill': 'map',
  'mappin.circle.fill': 'location-pin',
  'sun.max.fill': 'light-up',
  'moon.fill': 'moon',
  'cloud.fill': 'cloud',
  'cloud.rain.fill': 'rain',
  'cloud.snow.fill': 'snow',
  'cloud.bolt.fill': 'flash',
  'drop.fill': 'water',
  'flame.fill': 'fire',
  'leaf.fill': 'leaf',
  'hare.fill': 'flow-line',
  'tortoise.fill': 'flow-tree',
} as unknown as Partial<
  Record<
    import('expo-symbols').SymbolViewProps['name'],
    React.ComponentProps<typeof Entypo>['name']
  >
>;

export type IconSymbolName = keyof typeof MAPPING;

/**
 * An icon component that uses native SF Symbols on iOS, and Entypo icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 *
 * Icon `name`s are based on SF Symbols and require manual mapping to Entypo.
 */
export function Icons({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<ViewStyle>;
  weight?: SymbolWeight;
}) {
  const iconName = MAPPING[name] || 'help'; // Fallback to 'help' icon if mapping doesn't exist
  return <Entypo color={color} size={size} name={iconName} style={style} />;
}