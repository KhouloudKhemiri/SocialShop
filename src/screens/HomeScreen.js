import React, { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import API from "../services/api";

export default function HomeScreen() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View>
      <Text>Liste des produits</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text>{item.name} - {item.price} €</Text>
        )}
      />

    </View>
  );
}