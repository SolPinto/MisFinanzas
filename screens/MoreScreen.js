import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import MenuItem from '../components/MenuItem';
import { useProducts } from '../context/ProductsContext';
import { getProductTotals } from '../utils/products';
import { formatGs } from '../utils/format';
import { PRODUCT_KINDS } from '../constants/products';

export default function MoreScreen({ navigation }) {
  const { products } = useProducts();
  const { byKind } = getProductTotals(products);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {Object.entries(PRODUCT_KINDS).map(([kind, info]) => (
        <MenuItem
          key={kind}
          icon={info.icon}
          label={info.title}
          detail={byKind[kind] > 0 ? formatGs(byKind[kind]) : info.help}
          onPress={() => navigation.navigate('Products', { kind })}
        />
      ))}
      <MenuItem
        icon='pie-chart-outline'
        label='Estadísticas'
        detail='Gastos por categoría'
        onPress={() => navigation.navigate('Stats')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, paddingBottom: 32 },
});
