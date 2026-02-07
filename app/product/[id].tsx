import React from "react";
import { View, ScrollView, Image, Dimensions, StyleSheet } from "react-native";
import {
  Text,
  Button,
  ActivityIndicator,
  Surface,
  Divider,
  IconButton,
  Chip,
  Avatar,
} from "react-native-paper";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { fetchProductById } from "@/libs/api/products";
import { useCartStore } from "@/libs/store/cartStore";
import { Heart, ChevronLeft, Star, ShoppingCart, ShieldCheck } from "lucide-react-native";

const { width } = Dimensions.get("window");

// Modern Color Palette
const THEME = {
  primary: "#0f766e",
  secondary: "#1e293b",
  background: "#f8fafc", // Slate 50
  surface: "#ffffff",
  textMain: "#0f172a", // Slate 900
  textMuted: "#64748b", // Slate 500
  accent: "#f1f5f9", // Slate 100
  danger: "#e11d48",
  success: "#10b981",
};

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const addToCart = useCartStore((s) => s.addToCart);

  const { data, isLoading } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(Number(id)),
  });

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={THEME.primary} />
      </View>
    );
  }

  return (
    <View style={styles.mainContainer}>
      {/* FLOATING HEADER - Clear Glassmorphism Effect */}
      <View style={styles.headerActions}>
        <IconButton 
          icon={() => <ChevronLeft size={24} color={THEME.textMain} />} 
          mode="contained" 
          containerColor="rgba(255,255,255,0.9)" 
          onPress={() => router.back()} 
        />
        <IconButton 
          icon={() => <Heart size={22} color={THEME.danger} />} 
          mode="contained" 
          containerColor="rgba(255,255,255,0.9)" 
          onPress={() => {}} 
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 140 }}>
        {/* IMAGE CAROUSEL SECTION */}
        <View style={styles.imageContainer}>
          <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
            {data.images?.map((img: string, index: number) => (
              <Image key={index} source={{ uri: img }} style={styles.heroImage} />
            ))}
          </ScrollView>
        </View>

        <View style={styles.contentSection}>
          {/* HEADER INFO */}
          <View style={styles.rowBetween}>
            <Chip 
              textStyle={styles.categoryText} 
              style={styles.categoryChip}
            >
              {data.category.toUpperCase()}
            </Chip>
            <View style={styles.badgeRow}>
              <View style={styles.statusDot} />
              <Text style={styles.stockStatus}>{data.availabilityStatus}</Text>
            </View>
          </View>

          <Text variant="headlineSmall" style={styles.productTitle}>{data.title}</Text>
          
          <View style={styles.priceContainer}>
            <View>
              <View style={styles.row}>
                <Text style={styles.priceText}>${data.price}</Text>
                <Surface elevation={0} style={styles.discountBadge}>
                  <Text style={styles.discountText}>-{data.discountPercentage}%</Text>
                </Surface>
              </View>
            </View>
            <Surface elevation={0} style={styles.ratingBadge}>
              <Star size={16} color="#fbbf24" fill="#fbbf24" />
              <Text style={styles.ratingValue}>{data.rating}</Text>
              <Text style={styles.reviewCount}>({data.reviews.length} reviews)</Text>
            </Surface>
          </View>

          <Text variant="bodyMedium" style={styles.descriptionText}>{data.description}</Text>

          <Divider style={styles.divider} />

          {/* KEY SPECS GRID */}
          <Text variant="titleMedium" style={styles.sectionHeading}>Key Specifications</Text>
          <View style={styles.specGrid}>
            <SpecItem icon="tag-outline" label="Brand" value={data.brand} />
            <SpecItem icon="weight-kilogram" label="Weight" value={`${data.weight}g`} />
            <SpecItem icon="identifier" label="SKU" value={data.sku} />
            <SpecItem icon="truck-check-outline" label="Shipping" value={data.shippingInformation} />
          </View>

          {/* REVIEWS PREVIEW */}
          <View style={styles.rowBetween}>
            <Text variant="titleMedium" style={styles.sectionHeading}>User Reviews</Text>
            <Button compact mode="text" textColor={THEME.primary} labelStyle={{ fontWeight: "700" }}>View All</Button>
          </View>
          
          {data.reviews.slice(0, 2).map((review: any, index: number) => (
            <Surface key={index} elevation={0} style={styles.reviewCard}>
              <View style={styles.row}>
                <Avatar.Text size={36} label={review.reviewerName.charAt(0)} style={{ backgroundColor: THEME.accent }} labelStyle={{ color: THEME.primary }} />
                <View style={{ marginLeft: 12 }}>
                  <Text style={styles.reviewerName}>{review.reviewerName}</Text>
                  <View style={styles.row}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} color={i < review.rating ? "#fbbf24" : THEME.accent} fill={i < review.rating ? "#fbbf24" : "transparent"} />
                    ))}
                  </View>
                </View>
              </View>
              <Text style={styles.reviewComment}>{review.comment}</Text>
            </Surface>
          ))}
        </View>
      </ScrollView>

      {/* ACTION BAR - Elevated with Primary Colors */}
      <Surface elevation={5} style={styles.actionBar}>
        <Button
          mode="outlined"
          style={styles.cartBtn}
          textColor={THEME.primary}
          icon={() => <ShoppingCart size={18} color={THEME.primary} />}
          contentStyle={{ height: 54 }}
          onPress={() => addToCart(data)}
        >
          Add to Cart
        </Button>
        <Button
          mode="contained"
          style={[styles.actionBtn, styles.buyNowBtn]}
          buttonColor={THEME.primary}
          icon={() => <ShieldCheck size={18} color="white" />}
          contentStyle={{ height: 54 }}
          onPress={() => {}}
        >
          Buy Now
        </Button>
      </Surface>
    </View>
  );
}

const SpecItem = ({ icon, label, value }: { icon: string; label: string; value: string }) => (
  <View style={styles.specBox}>
    <View style={styles.specIconCircle}>
      <IconButton icon={icon} size={18} iconColor={THEME.primary} style={{ margin: 0 }} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.specLabel}>{label}</Text>
      <Text style={styles.specValue} numberOfLines={1}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: THEME.surface },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  headerActions: {
    position: 'absolute',
    top: 50,
    zIndex: 10,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  imageContainer: { backgroundColor: THEME.accent, height: 400 },
  heroImage: { width: width, height: 400, resizeMode: "contain" },
  contentSection: {
    marginTop: -30,
    backgroundColor: THEME.surface,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center' },
  badgeRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ecfdf5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: THEME.success, marginRight: 6 },
  categoryChip: { backgroundColor: THEME.accent, borderRadius: 10, borderWidth: 0 },
  categoryText: { fontSize: 10, fontWeight: '800', color: THEME.textMuted, letterSpacing: 1 },
  stockStatus: { color: THEME.success, fontWeight: '700', fontSize: 11, textTransform: 'capitalize' },
  productTitle: { fontWeight: '900', color: THEME.textMain, marginBottom: 10, letterSpacing: -0.5 },
  priceContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  priceText: { fontSize: 34, fontWeight: '900', color: THEME.textMain },
  discountBadge: { backgroundColor: THEME.danger, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, marginLeft: 10 },
  discountText: { color: 'white', fontWeight: 'bold', fontSize: 12 },
  ratingBadge: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 16, backgroundColor: THEME.background, gap: 4 },
  ratingValue: { fontWeight: '800', fontSize: 15, color: THEME.textMain },
  reviewCount: { fontSize: 12, color: THEME.textMuted },
  descriptionText: { color: THEME.textMuted, fontSize: 15, lineHeight: 24, marginBottom: 10 },
  divider: { marginVertical: 24, height: 1, backgroundColor: THEME.accent },
  sectionHeading: { fontWeight: '800', color: THEME.textMain, marginBottom: 18, fontSize: 18 },
  specGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  specBox: { width: '50%', flexDirection: 'row', alignItems: 'center', marginBottom: 20, paddingRight: 10 },
  specIconCircle: { backgroundColor: THEME.background, borderRadius: 12, marginRight: 12 },
  specLabel: { fontSize: 11, color: THEME.textMuted, marginBottom: 2 },
  specValue: { fontWeight: '700', color: THEME.textMain, fontSize: 14 },
  reviewCard: { padding: 16, backgroundColor: THEME.background, borderRadius: 20, marginBottom: 16 },
  reviewerName: { fontWeight: '800', fontSize: 15, color: THEME.textMain },
  reviewComment: { marginTop: 10, color: "#475569", fontSize: 14, lineHeight: 20 },
  actionBar: {
    position: "absolute",
    bottom: 0,
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 40,
    flexDirection: "row",
    gap: 12,
    backgroundColor: THEME.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  actionBtn: { flex: 1.2, borderRadius: 16 },
  cartBtn: { flex: 1, borderRadius: 16, borderWidth: 1.5, borderColor: THEME.primary },
  buyNowBtn: { elevation: 8 }
});