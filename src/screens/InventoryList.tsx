import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import listData from '../data/inventoryList.json';

export type InventoryListItem = {
  id: number;
  category: string;
  title: string;
  subTitle: string;
  startDate: string;
  endDate: string;
  count: number | null;
  status: 'Баталсан' | 'Шинэ';
};

type Props = {
  onSelectSurvey: (item: InventoryListItem) => void;
};

const inventoryData = listData as InventoryListItem[];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Баталсан':
      return '#36C09A';
    case 'Шинэ':
      return '#FFC234';
    default:
      return '#999999';
  }
};

export default function InventoryListScreen({onSelectSurvey}: Props) {
  const renderItem = ({item}: {item: InventoryListItem}) => {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.card}
        onPress={() => onSelectSurvey(item)}>

        <View style={[styles.statusBadge, {backgroundColor: getStatusColor(item.status)}]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>

        <Text style={styles.categoryText}>{item.category}</Text>
        <Text style={styles.titleText}>{item.title}</Text>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <MaterialIcons name="event" size={14} color="#B8BECC" />
            <Text style={styles.infoText}>{item.startDate}</Text>
          </View>

          <View style={styles.infoItem}>
            <MaterialIcons name="event" size={14} color="#B8BECC" />
            <Text style={styles.infoText}>{item.endDate}</Text>
          </View>

          {item.count !== null && (
            <View style={styles.infoItem}>
              <MaterialIcons name="person" size={14} color="#B8BECC" />
              <Text style={styles.infoText}>{item.count}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#6E97F2" />

      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity style={styles.backButton}>
            <MaterialIcons name="arrow-back-ios" size={20} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Тооллого хийх</Text>
        </View>

        <Text style={styles.headerSubTitle}>Гэнэтийн тооллого</Text>
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.sectionTitle}>Тооллогын жагсаалт</Text>

        <FlatList
          data={inventoryData}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />

        <TouchableOpacity style={styles.fab}>
          <MaterialIcons name="add" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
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
    paddingBottom: 50,
    backgroundColor: '#6E97F2',
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 8,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSubTitle: {
    marginTop: 12,
    paddingHorizontal: 30,
    fontSize: 13,
    color: '#F3F3F3',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingTop: 18,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111B37',
    marginBottom: 14,
  },
  listContent: {
    paddingBottom: 110,
  },
  card: {
    backgroundColor: '#F9F9F9',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    position: 'relative',
  },
  statusBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderTopRightRadius: 14,
    borderBottomLeftRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  categoryText: {
    fontSize: 12,
    color: '#A4ABBF',
    marginBottom: 6,
    marginTop: 2,
  },
  titleText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111B37',
    marginBottom: 12,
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
    fontSize: 12,
    color: '#A4ABBF',
    marginLeft: 6,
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