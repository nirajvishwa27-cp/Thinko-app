import React from "react";
import { Pressable, View, StyleSheet } from "react-native";
import { Card, Text } from "react-native-paper";
import { Plus } from "lucide-react-native";

export default function ProductCard({ product, onPress }: any) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Card mode="elevated" style={styles.card}>
        <View style={styles.imageWrapper}>
          <Card.Cover
            source={{ uri: product.thumbnail }}
            resizeMode="cover"
            style={styles.image}
          />
          {/* Subtle Tag Overlay */}
          <View style={styles.categoryTag}>
            <Text style={styles.tagText}>{product.category}</Text>
          </View>
        </View>

        <Card.Content style={styles.content}>
          <Text numberOfLines={1} style={styles.productTitle}>
            {product.title}
          </Text>
          
          <View style={styles.footer}>
            <Text style={styles.priceText}>
              ${product.price}
            </Text>
            <View style={styles.addButton}>
              <Plus size={16} color="#fff" strokeWidth={3} />
            </View>
          </View>
        </Card.Content>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 0.5, padding: 6 },
  card: {
    borderRadius: 20,
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  imageWrapper: {
    position: "relative",
    backgroundColor: "#f1f5f9",
  },
  image: {
    height: 160,
    backgroundColor: "transparent",
  },
  categoryTag: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "rgba(255,255,255,0.85)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: { fontSize: 10, fontWeight: "700", color: "#64748b", textTransform: "uppercase" },
  content: { paddingVertical: 12, paddingHorizontal: 10 },
  productTitle: { 
    fontSize: 14, 
    fontWeight: "700", 
    color: "#334155", 
    marginBottom: 8 
  },
  footer: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center" 
  },
  priceText: { 
    fontSize: 16, 
    fontWeight: "800", 
    color: "#0f766e" 
  },
  addButton: {
    backgroundColor: "#1e293b",
    padding: 6,
    borderRadius: 10,
  }
});