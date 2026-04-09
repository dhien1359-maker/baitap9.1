import React from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const CATEGORIES = [
  { id: '1', name: 'Pizza', image: require('../../assets/food1.png') },
  { id: '2', name: 'Burgers', image: require('../../assets/food2.png') },
  { id: '3', name: 'Steak', image: require('../../assets/food3.png') },
];

const FOOD_ITEMS = [
  { id: '1', name: 'Food 1', price: '1$', shop: 'By Viet Nam', image: require('../../assets/food4.png') },
  { id: '2', name: 'Food 2', price: '3$', shop: 'By Korea', image: require('../../assets/food5.png') },
];

const HomeScreen = () => {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerTitle}>Explorer</Text>

      <View style={styles.searchContainer}>
        <Ionicons name="location-outline" size={20} color="#000" />
        <TextInput style={styles.searchInput} placeholder="Search for meals or area" />
        <Ionicons name="search" size={20} color="#000" />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Top Categories</Text>
        <TouchableOpacity>
          <Text style={styles.filterText}>Filter</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={CATEGORIES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.categoryCard}>
            <Image source={item.image} style={styles.categoryImage} />
            <Text style={styles.categoryName}>{item.name}</Text>
          </View>
        )}
      />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Popular Items</Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View all</Text>
        </TouchableOpacity>
      </View>

      {FOOD_ITEMS.map((item) => (
        <TouchableOpacity key={item.id} style={styles.foodCard} onPress={() => navigation.navigate('FoodDetail')}>
          <Image source={item.image} style={styles.foodImage} />
          <Text style={styles.foodName}>{item.name}</Text>
          <Text style={styles.foodShop}>{item.shop}</Text>
          <Text style={styles.foodPrice}>{item.price}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 15 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', marginTop: 40, marginBottom: 20 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', padding: 10, borderRadius: 8, marginBottom: 20 },
  searchInput: { flex: 1, marginLeft: 10 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold' },
  filterText: { color: '#FFA500' },
  viewAll: { color: '#FFA500' },
  categoryCard: { alignItems: 'center', marginRight: 15 },
  categoryImage: { width: 80, height: 60, borderRadius: 10 },
  categoryName: { marginTop: 5, fontSize: 14 },
  foodCard: { backgroundColor: '#fff', borderRadius: 12, padding: 15, marginBottom: 15, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  foodImage: { width: '100%', height: 180, borderRadius: 12, marginBottom: 10 },
  foodName: { fontSize: 16, fontWeight: 'bold' },
  foodShop: { color: 'gray', marginVertical: 5 },
  foodPrice: { fontSize: 16, fontWeight: 'bold', color: '#FFA500' },
});