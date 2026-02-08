import React from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import ProductDetailsScreen from '@/components/ProductDetailScreen';

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  return <ProductDetailsScreen route={{ params: { productId: Number(id) } }} navigation={router} />;
}