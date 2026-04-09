import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Modal,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import productsJson from '../data/inventoryDetail.json';
import {InventoryListItem} from './InventoryList';
import InventoryAddScreen from './InventoryAdd';

type ProductItem = {
  id: number;
  name: string;
  qty: number;
  uom: number;
  code: string;
};

type Props = {
  survey: InventoryListItem;
  onBack: () => void;
};

const baseProducts = productsJson as Record<string, ProductItem[]>;
const STORAGE_KEY = 'inventory_data';

export default function InventoryDetailScreen({survey, onBack}: Props) {
  const [productList, setProductList] = useState<ProductItem[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  useEffect(() => {
    const loadData = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as Record<string, ProductItem[]>;
          setProductList(parsed[String(survey.id)] || []);
        } else {
          setProductList(baseProducts[String(survey.id)] || []);
        }
      } catch {
        setProductList(baseProducts[String(survey.id)] || []);
      }
    };
    loadData();
  }, [survey.id]);
  
  const handleSave = async (newItem: {name: string; qty: number; uom: number; code: string}) => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const allData: Record<string, ProductItem[]> = stored
        ? JSON.parse(stored)
        : {...baseProducts};

      const key = String(survey.id);
      const currentList = allData[key] || [];
      const nextId = currentList.length > 0
        ? Math.max(...currentList.map(i => i.id)) + 1
        : 1;

      const added: ProductItem = {id: nextId, ...newItem};
      const updated = [...currentList, added];

      allData[key] = updated;
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(allData));
      setProductList(updated);
    } catch (e) {
      console.error('Хадгалахад алдаа гарлаа:', e);
    }
  };

  const renderItem = ({item}: {item: ProductItem}) => (
    <View style={styles.card}>
      <View style={styles.cardLeft}>
        <Text style={styles.productName}>{item.name}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <MaterialIcons name="inventory" size={14} color="#BAC0CD" />
            <Text style={styles.metaText}>{item.uom} ш</Text>
          </View>
          <View style={styles.metaItem}>
            <MaterialIcons name="qr-code-scanner" size={14} color="#BAC0CD" />
            <Text style={styles.metaText}>{item.code}</Text>
          </View>
        </View>
      </View>
      <Text style={styles.qtyText}>{item.qty}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#6E97F2" />

      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={20} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.headerTitles}>
            <Text style={styles.headerTitle}>{survey.title}</Text>
            <Text style={styles.headerSubTitle}>{survey.subTitle}</Text>
          </View>
          <View style={styles.cartBox}>
            <MaterialIcons name="shopping-cart" size={20} color="#FFFFFF" />
            <Text style={styles.cartText}>{survey.count ?? 0}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <MaterialIcons name="event" size={14} color="#EAF0FF" />
            <Text style={styles.infoText}>{survey.startDate}</Text>
          </View>
          <View style={styles.infoItem}>
            <MaterialIcons name="event" size={14} color="#EAF0FF" />
            <Text style={styles.infoText}>{survey.endDate}</Text>
          </View>
          {survey.count !== null && (
            <View style={styles.infoItem}>
              <MaterialIcons name="person" size={14} color="#EAF0FF" />
              <Text style={styles.infoText}>{survey.count}</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.sectionTitle}>Тооллогын явц</Text>

        <FlatList
          data={productList}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />

        <TouchableOpacity
          style={styles.fab}
          onPress={() => setShowAdd(true)}>
          <MaterialIcons name="add" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Bottom sheet modal */}
      <Modal
        visible={showAdd}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAdd(false)}>
        <InventoryAddScreen
          surveyId={survey.id}
          onClose={() => setShowAdd(false)}
          onSave={handleSave}
        />
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#6E97F2',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    backgroundColor: '#6E97F2',
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  backButton: {
    marginRight: 8,
  },
  headerTitles: {
    flex: 1,
    paddingRight: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSubTitle: {
    fontSize: 13,
    color: '#E8EEFF',
    marginTop: 2,
  },
  cartBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  infoText: {
    marginLeft: 6,
    color: '#EAF0FF',
    fontSize: 12,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#F3F3F3',
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingTop: 18,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#182033',
    marginBottom: 14,
  },
  listContent: {
    paddingBottom: 110,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardLeft: {
    flex: 1,
    paddingRight: 12,
  },
  productName: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: '#1B2339',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  metaText: {
    fontSize: 12,
    color: '#A9B1C1',
    marginLeft: 6,
  },
  qtyText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#16203A',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#6692F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
});