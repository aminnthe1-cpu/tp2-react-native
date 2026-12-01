
import React from 'react';

import {
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  useWindowDimensions,
  ScrollView,
  Pressable,
} from 'react-native';

import { useSelector } from 'react-redux';

const ProductDetailsScreen = () => {
  const product = useSelector(
    (state) => state.products.selectedProduct
  );

  const { width } = useWindowDimensions();

  const addToCart = () => {
    console.warn('add to cart');
  };

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>No product selected</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        <FlatList
          data={product.images}
          renderItem={({ item }) => (
            <Image
              source={{ uri: item }}
              style={{ width, aspectRatio: 1 }}
              resizeMode="contain"
            />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          keyExtractor={(item, index) => `${item}-${index}`}
        />

        <View style={styles.details}>
          <Text style={styles.title}>{product.name}</Text>
          <Text style={styles.price}>{product.price} DT</Text>
          <Text style={styles.description}>
            {product.description}
          </Text>
        </View>
      </ScrollView>

      <Pressable
        onPress={addToCart}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Add to cart</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  details: {
    padding: 20,
    paddingBottom: 110,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  price: {
    fontSize: 20,
    fontWeight: '600',
  },
  description: {
    marginTop: 15,
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
  },
  button: {
    position: 'absolute',
    bottom: 25,
    alignSelf: 'center',
    width: '90%',
    padding: 18,
    borderRadius: 30,
    backgroundColor: 'black',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ProductDetailsScreen;
