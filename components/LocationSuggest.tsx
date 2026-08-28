import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { colors } from '@/constants/theme';
import { searchPlaces } from '@/lib/places';
import type { Place } from '@/types';

export function LocationSuggest({
  label,
  value,
  onChangeText,
  onSelect,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  onSelect: (place: Place) => void;
}) {
  const [open, setOpen] = useState(false);
  const [matches, setMatches] = useState<Place[]>([]);

  useEffect(() => {
    let cancelled = false;
    const handle = setTimeout(() => {
      if (value.trim().length < 2) {
        setMatches([]);
        return;
      }
      searchPlaces(value).then((places) => {
        if (!cancelled) setMatches(places);
      });
    }, 280);
    return () => {
      cancelled = true;
      clearTimeout(handle);
    };
  }, [value]);

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={(text) => {
          onChangeText(text);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        placeholder={`${label} any place or address`}
        placeholderTextColor={colors.slate}
        style={styles.input}
      />
      {open && matches.length > 0 ? (
        <View style={styles.list}>
          {matches.map((item) => (
            <Pressable
              key={item.id}
              style={styles.row}
              onPress={() => {
                onSelect(item);
                setOpen(false);
              }}
            >
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>{item.subtitle}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    zIndex: 2,
  },
  label: {
    color: colors.amber,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  input: {
    height: 42,
    borderRadius: 10,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 12,
    color: colors.black,
    fontWeight: '600',
  },
  list: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 10,
    marginTop: 4,
    overflow: 'hidden',
  },
  row: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  name: {
    fontWeight: '800',
    color: colors.black,
  },
  meta: {
    color: colors.slate,
    fontSize: 11,
    marginTop: 2,
  },
});
