import React from "react";
import { useRouter } from "expo-router";
import { useCartStore } from "@/store/cartStore";
import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from "@/services/api";
import { Product } from '@/types/product';
import { Platform } from "react-native";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator} from 'react-native'

export default function ProductListScreen() {
    const router = useRouter();
    const cartItemCount = useCartStore((state) => state.getItemCount());

    const { data, isLoading, error} = useQuery({
        queryKey: ['products'],
        queryFn: fetchProducts,
    });

    if(isLoading) {
        return(
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#007AFF" />
            </View>
        );
    }

    if(error) {
        return(
            <View style={styles.centered}>
                <Text style={styles.errorText}>error loading products</Text>
            </View>
        );
    }

    const renderProduct = ({ item}: { item: Product}) => (
        <TouchableOpacity style={styles.card} onPress={() => router.push(`/product/${item.id}`)}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />
            <View style={styles.info}>
                <Text style={styles.title} numberOfLines={2}>
                {item.title}
                </Text>
                <Text style={styles.price}>${item.price}</Text>
                <Text style={styles.rating}>rating: {item.rating}</Text>
            </View>
        </TouchableOpacity>
    );

    return(
        <View style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.headerTitle}>Products</Text>
            <View style={styles.cartBadge}>
            <Text style={styles.cartText}>{cartItemCount}</Text>
            </View>
        </View>
        <FlatList
            data={data?.products}
            renderItem={renderProduct}
            keyExtractor={(item) => item.id.toString()}
            numColumns={Platform.OS === 'web' ? 3 : 2}
            key={Platform.OS === 'web' ? 'web-3-col' : 'mobile-2-col'} 
        />
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: Platform.OS === 'android' ? 60 : 30,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: '#000000',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff'
  },
  cartBadge: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  cartText: {
    color: '#000000',
    fontWeight: 'bold',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
  },
  card: {
    flex: 1,
    maxWidth: Platform.OS === 'web' ? "80%" : undefined,
    backgroundColor: '#fff',
    margin: 8,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: Platform.OS === 'web' ? 350 : undefined,
    height: Platform.OS === 'web' ? 350 : 150,
    resizeMode: 'cover',
  },
  info: {
    padding: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 4,
  },
  rating: {
    fontSize: 12,
    color: '#666',
  },
});