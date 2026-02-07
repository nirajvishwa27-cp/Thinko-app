import React from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { Text, Appbar, Badge, Surface, ActivityIndicator, useTheme } from "react-native-paper";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/libs/api/products";
import { useRouter } from "expo-router";
import ProductCard from "@/libs/components/ProductCard";
import { useCartStore } from "@/libs/store/cartStore";
import { ShoppingBag, LayoutGrid } from "lucide-react-native";

export default function ProductListScreen() {
  const router = useRouter();
  const theme = useTheme();
  const cartCount = useCartStore((s) => s.items.length);

  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  if (isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator animating={true} color="#0f766e" size="large" />
        <Text style={{ marginTop: 12, color: "#64748b" }}>Fetching curated items...</Text>
      </View>
    );
  }

  return (
    <Surface style={styles.mainContainer}>
      <Appbar.Header style={styles.header} elevated>
        <Appbar.Action icon={() => <LayoutGrid size={22} color="#0f766e" />} />
        <Appbar.Content 
          title="ThinkO Store" 
          titleStyle={styles.headerTitle} 
        />
        <View style={styles.cartIconWrapper}>
          <Appbar.Action 
            icon={() => <ShoppingBag size={24} color="#1e293b" />} 
            onPress={() => {}} 
          />
          {cartCount > 0 && (
            <Badge style={styles.cartBadge} size={20}>
              {cartCount}
            </Badge>
          )}
        </View>
      </Appbar.Header>

      <FlatList
        data={data.products}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => router.push(`/product/${item.id}`)}
          />
        )}
        contentContainerStyle={styles.listPadding}
        showsVerticalScrollIndicator={false}
      />
    </Surface>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: "#f8fafc" },
  loaderContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f8fafc" },
  header: { backgroundColor: "#fff" },
  headerTitle: { fontSize: 20, fontWeight: "800", color: "#1e293b", letterSpacing: -0.5 },
  cartIconWrapper: { position: "relative", marginRight: 8 },
  cartBadge: { position: "absolute", top: 4, right: 4, backgroundColor: "#0f766e", fontWeight: "bold" },
  listPadding: { paddingHorizontal: 12, paddingTop: 12, paddingBottom: 100 }
});