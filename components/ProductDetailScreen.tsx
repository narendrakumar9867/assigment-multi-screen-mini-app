import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchProductById } from '../services/api';
import { useCartStore } from '../store/cartStore';
import { View, Text, Image,ScrollView, StyleSheet, ActivityIndicator,TouchableOpacity} from 'react-native';
import { Platform } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function ProductDetailsScreen({ route }: any) {
  const { productId } = route.params;
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const cartItems = useCartStore((state) => state.items);
  const [showReviews, setShowReviews] = useState(false);

  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => fetchProductById(productId),
  });

  const isInCart = cartItems.some((item) => item.id === productId);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#000000" />
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Error loading product</Text>
      </View>
    );
  }

  return (
    <>
    <View style={styles.header}>
        <Text style={styles.headerTitle}>Item</Text>
    </View>
    <ScrollView style={styles.container}>
        <Image source={{ uri: product.images[0] }} style={styles.mainImage} />
      
        <View style={styles.content}>
            <Text style={styles.title}>{product.title}</Text>
            
            <View style={styles.row}>
              <View>
                <Text style={styles.price}>${product.price}</Text>
                <Text style={styles.discount}>{product.discountPercentage}% OFF</Text>
              </View>
              <Text style={styles.rating}>rating: {product.rating}</Text>
            </View>

            <View style={styles.infoRow}>
            <Text style={styles.label}>Brand:</Text>
            <Text style={styles.value}>{product.brand}</Text>
            </View>

            <View style={styles.infoRow}>
            <Text style={styles.label}>Category:</Text>
            <Text style={styles.value}>{product.category}</Text>
            </View>

            <View style={styles.infoRow}>
            <Text style={styles.label}>Stock:</Text>
            <Text style={styles.value}>{product.stock} available</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Warranty:</Text>
              <Text style={styles.value}>{product.warrantyInformation}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Shipping:</Text>
              <Text style={styles.value}>{product.shippingInformation}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Status:</Text>
              <Text style={styles.value}>{product.availabilityStatus}</Text>
            </View>

            <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{product.description}</Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Tags</Text>
              <View style={styles.tagsContainer}>
                {product.tags?.map((tag: string, index: number) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <TouchableOpacity onPress={() => setShowReviews(!showReviews)}>
                <Text style={styles.sectionTitle}>
                  Reviews ({product.reviews?.length || 0}) {showReviews ? '▼' : '▶'}
                </Text>
              </TouchableOpacity>
              
              {showReviews && product.reviews?.map((review: any, index: number) => (
                <View key={index} style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                    <Text style={styles.reviewerName}>{review.reviewerName}</Text>
                    <Text style={styles.reviewRating}><Ionicons name='star'/> {review.rating}</Text>
                  </View>
                  <Text style={styles.reviewComment}>{review.comment}</Text>
                  <Text style={styles.reviewDate}>
                    {new Date(review.date).toLocaleDateString()}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.buttonContainer}>
            {isInCart ? (
                <TouchableOpacity
                style={[styles.button, styles.removeButton]}
                onPress={() => removeItem(product.id)}
                >
                <Text style={styles.buttonText}>Remove from Cart</Text>
                </TouchableOpacity>
            ) : (
                <TouchableOpacity
                style={styles.button}
                onPress={() => addItem(product)}
                >
                <Text style={styles.buttonText}>Add to Cart</Text>
                </TouchableOpacity>
            )}
            </View>
        </View>
    </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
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
    fontWeight: 'semibold',
    color: '#fff'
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
  mainImage: {
    width: Platform.OS === 'web' ? 600 : 350,
    height: Platform.OS === 'web' ? 600 : 400,
    resizeMode: 'cover',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
  },
  rating: {
    fontSize: 16,
    color: '#666',
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
    color: '#666',
  },
  value: {
    fontSize: 16,
    color: '#333',
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#666',
  },
  buttonContainer: {
    marginTop: 24,
    marginBottom: 32,
  },
  button: {
    backgroundColor: '#000000',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  removeButton: {
    backgroundColor: '#888888',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#000000',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    color: '#fff',
    fontSize: 12,
  },
  reviewCard: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  reviewerName: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  reviewRating: {
    fontSize: 14,
    color: '#666',
  },
  reviewComment: {
    fontSize: 14,
    marginBottom: 4,
  },
  reviewDate: {
    fontSize: 12,
    color: '#999',
  },
  discount: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: 'bold',
    marginTop: 4,
  },
});