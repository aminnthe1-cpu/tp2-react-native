
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable, Text } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

import ProductDetailsScreen from './screens/ProductDetailsScreen';
import ProductsScreen from './screens/ProductsScreen';
import ShoppingCart from './screens/ShoppingCart';

const Stack = createNativeStackNavigator();

const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Products"
          component={ProductsScreen}
          options={({ navigation }) => ({
            title: 'Products',
            headerRight: () => (
              <Pressable
                onPress={() => navigation.navigate('Cart')}
                hitSlop={15}
                style={{ marginRight: 40, padding: 8 }}
              >
                <FontAwesome5
                  name="shopping-cart"
                  size={22}
                  color="black"
                />
              </Pressable>
            ),
          })}
        />

        <Stack.Screen
          name="Product Detail"
          component={ProductDetailsScreen}
          options={{
            presentation: 'fullScreenModal',
            title: 'Product Details',
          }}
        />

        <Stack.Screen
          name="Cart"
          component={ShoppingCart}
          options={{ title: 'Shopping Cart' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
