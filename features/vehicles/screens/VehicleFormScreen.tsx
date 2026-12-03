import { useHeaderHeight } from '@react-navigation/elements';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  LayoutChangeEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';
import { FormField } from '../../../components/FormField';
import { RootStackParamList } from '../../../navigation/types';
import { colors, spacing, typography } from '../../../theme';
import { useVehicles } from '../VehicleContext';

type Props = NativeStackScreenProps<RootStackParamList, 'VehicleForm'>;
type Errors = Partial<Record<'brand' | 'model' | 'year' | 'price', string>>;
type FieldKey = 'brand' | 'model' | 'year' | 'price' | 'mileage' | 'fuel';

export function VehicleFormScreen({ navigation, route }: Props) {
  const { getVehicle, addVehicle, updateVehicle } = useVehicles();
  const existing = route.params?.vehicleId ? getVehicle(route.params.vehicleId) : undefined;
  const headerHeight = useHeaderHeight();

  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const fieldPositions = useRef<
    Partial<Record<FieldKey, { y: number; height: number }>>
  >({});
  const focusedField = useRef<FieldKey | null>(null);
  const keyboardVisible = useRef(false);
  const viewportHeight = useRef(0);
  const scrollY = useRef(0);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const [brand, setBrand] = useState(existing?.brand ?? '');
  const [model, setModel] = useState(existing?.model ?? '');
  const [year, setYear] = useState(existing?.year.toString() ?? '');
  const [price, setPrice] = useState(existing?.price.toString() ?? '');
  const [mileage, setMileage] = useState(existing?.mileage.toString() ?? '0');
  const [fuel, setFuel] = useState(existing?.fuel ?? 'Gasolina');
  const [errors, setErrors] = useState<Errors>({});

  const scrollToFocusedField = useCallback(() => {
    const key = focusedField.current;
    if (!key) {
      return;
    }

    const position = fieldPositions.current[key];
    const viewport = viewportHeight.current;
    if (!position || viewport <= 0) {
      return;
    }

    const gap = spacing.sm;
    const fieldBottom = position.y + position.height;

    // Só desliza se o campo estiver tapado pelo teclado, deixando-o
    // logo acima do topo do teclado.
    if (fieldBottom <= scrollY.current + viewport - gap) {
      return;
    }

    scrollRef.current?.scrollTo({
      y: Math.max(0, fieldBottom - viewport + gap),
      animated: true,
    });
  }, []);

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSubscription = Keyboard.addListener(showEvent, (event) => {
      keyboardVisible.current = true;
      setKeyboardHeight(event.endCoordinates.height);
    });

    const hideSubscription = Keyboard.addListener(hideEvent, () => {
      keyboardVisible.current = false;
      setKeyboardHeight(0);
    });

    // iOS animates the keyboard, so scroll again once the animation has finished.
    const didShowSubscription = Keyboard.addListener('keyboardDidShow', () => {
      scrollToFocusedField();
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
      didShowSubscription.remove();
    };
  }, [scrollToFocusedField]);

  useEffect(() => {
    if (keyboardHeight > 0) {
      const frame = requestAnimationFrame(scrollToFocusedField);
      return () => cancelAnimationFrame(frame);
    }
  }, [keyboardHeight, scrollToFocusedField]);

  const handleFieldFocus = (key: FieldKey) => {
    focusedField.current = key;
    if (keyboardVisible.current) {
      scrollToFocusedField();
    }
  };

  const handleFieldLayout = (key: FieldKey) => (event: LayoutChangeEvent) => {
    const { y, height } = event.nativeEvent.layout;
    fieldPositions.current[key] = { y, height };
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      title: existing ? 'Editar viatura' : 'Nova viatura',
    });
  }, [navigation, existing]);

  const save = () => {
    const nextErrors: Errors = {};

    if (brand.trim().length < 2) {
      nextErrors.brand = 'Indique uma marca com pelo menos 2 letras.';
    }

    if (model.trim().length < 2) {
      nextErrors.model = 'Indique o modelo da viatura.';
    }

    const currentYear = new Date().getFullYear();
    const parsedYear = Number(year);
    if (!Number.isInteger(parsedYear) || parsedYear < 1950 || parsedYear > currentYear + 1) {
      nextErrors.year = 'Indique um ano válido.';
    }

    const parsedPrice = Number(price);
    if (!parsedPrice || parsedPrice <= 0) {
      nextErrors.price = 'Indique um preço superior a zero.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const item = {
      brand: brand.trim(),
      model: model.trim(),
      year: parsedYear,
      price: parsedPrice,
      mileage: Number(mileage) || 0,
      fuel: fuel.trim() || 'Gasolina',
      featured: existing?.featured ?? false,
    };

    if (existing) {
      updateVehicle(existing.id, item);
      navigation.navigate('VehicleDetail', { vehicleId: existing.id });
    } else {
      addVehicle(item);
      navigation.navigate('Vehicles');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        scrollEventThrottle={16}
        onScroll={(event) => {
          scrollY.current = event.nativeEvent.contentOffset.y;
        }}
        onLayout={(event) => {
          viewportHeight.current = event.nativeEvent.layout.height;
        }}
      >
        <Text style={styles.help}>
          Preencha os dados da viatura. Marca, modelo, ano e preço são obrigatórios.
        </Text>

        <FormField
          label="Marca"
          value={brand}
          onChangeText={setBrand}
          placeholder="Ex.: Toyota"
          error={errors.brand}
          onFocus={() => handleFieldFocus('brand')}
          onLayout={handleFieldLayout('brand')}
        />

        <FormField
          label="Modelo"
          value={model}
          onChangeText={setModel}
          placeholder="Ex.: Corolla"
          error={errors.model}
          onFocus={() => handleFieldFocus('model')}
          onLayout={handleFieldLayout('model')}
        />

        <FormField
          label="Ano"
          value={year}
          onChangeText={setYear}
          placeholder="Ex.: 2022"
          error={errors.year}
          keyboardType="numeric"
          onFocus={() => handleFieldFocus('year')}
          onLayout={handleFieldLayout('year')}
        />

        <FormField
          label="Preço (€)"
          value={price}
          onChangeText={setPrice}
          placeholder="Ex.: 18900"
          error={errors.price}
          keyboardType="numeric"
          onFocus={() => handleFieldFocus('price')}
          onLayout={handleFieldLayout('price')}
        />

        <FormField
          label="Quilómetros"
          value={mileage}
          onChangeText={setMileage}
          placeholder="Ex.: 25000"
          keyboardType="numeric"
          onFocus={() => handleFieldFocus('mileage')}
          onLayout={handleFieldLayout('mileage')}
        />

        <FormField
          label="Combustível"
          value={fuel}
          onChangeText={setFuel}
          placeholder="Ex.: Híbrido"
          onFocus={() => handleFieldFocus('fuel')}
          onLayout={handleFieldLayout('fuel')}
        />

        <Pressable style={styles.button} onPress={save}>
          <Text style={styles.buttonText}>
            {existing ? 'Guardar alterações' : 'Adicionar viatura'}
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    backgroundColor: colors.background,
  },
  help: {
    color: colors.muted,
    fontFamily: typography.regular,
    lineHeight: 20,
    marginBottom: spacing.lg,
  },
  button: {
    marginTop: spacing.sm,
    backgroundColor: colors.primary,
    padding: 16,
    alignItems: 'center',
    borderRadius: 14,
  },
  buttonText: {
    color: colors.surface,
    fontFamily: typography.bold,
    fontSize: 16,
  },
});
