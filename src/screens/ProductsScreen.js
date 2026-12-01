
import React from 'react';
import {
  StyleSheet,
  View,
  Image,
  FlatList,
  Pressable,
  Text,
} from 'react-native';

import { useDispatch, useSelector } from 'react-redux';
import { setSelectedProduct } from '../store/productsSlice';

const ProductsScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => {
              dispatch(setSelectedProduct(item.id));
              navigation.navigate('Product Detail');
            }}
            style={styles.itemContainer}
          >
            <Image
              source={{ uri: item.image }}
              style={styles.image}
            />
            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.price} DT</Text>
          </Pressable>
        )}
        numColumns={2}
        key={2}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  itemContainer: {
    flex: 1,
    margin: 5,
    padding: 5,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    resizeMode: 'contain',
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
    marginTop: 5,
  },
});

export default ProductsScreen;
