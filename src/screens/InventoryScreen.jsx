import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

// Datos de sucursales
const sucursalesData = [
  { id: 'all', nombre: 'Todas las Sucursales' },
  { id: 'centro', nombre: 'Sucursal Centro' },
  { id: 'norte', nombre: 'Sucursal Norte' },
  { id: 'sur', nombre: 'Sucursal Sur' },
  { id: 'este', nombre: 'Sucursal Este' },
  { id: 'oeste', nombre: 'Sucursal Oeste' },
];

// Datos de productos por sucursal
const inventarioData = {
  centro: [
    { id: '1', codigo: 'ARR-001', nombre: 'Arroz Diana 1kg', categoria: 'Granos', stock: 120, stockMinimo: 50, precio: 12.50 },
    { id: '2', codigo: 'ACE-001', nombre: 'Aceite Girasol 1L', categoria: 'Aceites', stock: 15, stockMinimo: 30, precio: 28.00 },
    { id: '3', codigo: 'AZU-001', nombre: 'Azúcar Refinada 1kg', categoria: 'Endulzantes', stock: 80, stockMinimo: 40, precio: 15.00 },
    { id: '4', codigo: 'HAR-001', nombre: 'Harina de Trigo 1kg', categoria: 'Harinas', stock: 5, stockMinimo: 25, precio: 15.40 },
    { id: '5', codigo: 'LEC-001', nombre: 'Leche Entera 1L', categoria: 'Lácteos', stock: 200, stockMinimo: 100, precio: 8.50 },
    { id: '6', codigo: 'CAF-001', nombre: 'Café Molido 500g', categoria: 'Bebidas', stock: 8, stockMinimo: 20, precio: 35.00 },
  ],
  norte: [
    { id: '1', codigo: 'ARR-001', nombre: 'Arroz Diana 1kg', categoria: 'Granos', stock: 45, stockMinimo: 50, precio: 12.50 },
    { id: '2', codigo: 'ACE-001', nombre: 'Aceite Girasol 1L', categoria: 'Aceites', stock: 60, stockMinimo: 30, precio: 28.00 },
    { id: '3', codigo: 'AZU-001', nombre: 'Azúcar Refinada 1kg', categoria: 'Endulzantes', stock: 10, stockMinimo: 40, precio: 15.00 },
    { id: '4', codigo: 'PAS-001', nombre: 'Pasta Espagueti 500g', categoria: 'Pastas', stock: 90, stockMinimo: 30, precio: 8.00 },
    { id: '5', codigo: 'ATU-001', nombre: 'Atún en Lata 170g', categoria: 'Enlatados', stock: 150, stockMinimo: 50, precio: 15.00 },
  ],
  sur: [
    { id: '1', codigo: 'LEC-001', nombre: 'Leche Entera 1L', categoria: 'Lácteos', stock: 25, stockMinimo: 100, precio: 8.50 },
    { id: '2', codigo: 'MAN-001', nombre: 'Mantequilla 250g', categoria: 'Lácteos', stock: 40, stockMinimo: 20, precio: 18.00 },
    { id: '3', codigo: 'QUE-001', nombre: 'Queso Fresco 500g', categoria: 'Lácteos', stock: 12, stockMinimo: 15, precio: 12.50 },
    { id: '4', codigo: 'JAB-001', nombre: 'Jabón en Barra', categoria: 'Limpieza', stock: 200, stockMinimo: 50, precio: 4.50 },
    { id: '5', codigo: 'DET-001', nombre: 'Detergente 1kg', categoria: 'Limpieza', stock: 3, stockMinimo: 20, precio: 17.67 },
  ],
  este: [
    { id: '1', codigo: 'ARR-001', nombre: 'Arroz Diana 1kg', categoria: 'Granos', stock: 75, stockMinimo: 50, precio: 12.50 },
    { id: '2', codigo: 'SAL-001', nombre: 'Salsa de Tomate 400g', categoria: 'Salsas', stock: 18, stockMinimo: 25, precio: 12.00 },
    { id: '3', codigo: 'CHO-001', nombre: 'Chocolate en Polvo 400g', categoria: 'Bebidas', stock: 30, stockMinimo: 15, precio: 22.00 },
    { id: '4', codigo: 'GAL-001', nombre: 'Galletas Surtidas 400g', categoria: 'Snacks', stock: 0, stockMinimo: 30, precio: 12.00 },
    { id: '5', codigo: 'CER-001', nombre: 'Cereal Integral 350g', categoria: 'Cereales', stock: 55, stockMinimo: 20, precio: 18.67 },
  ],
  oeste: [
    { id: '1', codigo: 'ACE-001', nombre: 'Aceite Girasol 1L', categoria: 'Aceites', stock: 8, stockMinimo: 30, precio: 28.00 },
    { id: '2', codigo: 'HAR-001', nombre: 'Harina de Trigo 1kg', categoria: 'Harinas', stock: 65, stockMinimo: 25, precio: 15.40 },
    { id: '3', codigo: 'PAS-001', nombre: 'Pasta Espagueti 500g', categoria: 'Pastas', stock: 40, stockMinimo: 30, precio: 8.00 },
    { id: '4', codigo: 'SAR-001', nombre: 'Sardinas 125g', categoria: 'Enlatados', stock: 100, stockMinimo: 40, precio: 5.20 },
    { id: '5', codigo: 'CAF-001', nombre: 'Café Molido 500g', categoria: 'Bebidas', stock: 2, stockMinimo: 20, precio: 35.00 },
    { id: '6', codigo: 'LEC-001', nombre: 'Leche Entera 1L', categoria: 'Lácteos', stock: 50, stockMinimo: 100, precio: 8.50 },
  ],
};

// Obtener todos los productos de todas las sucursales
const getAllProducts = () => {
  const allProducts = [];
  Object.keys(inventarioData).forEach(sucursalId => {
    inventarioData[sucursalId].forEach(producto => {
      allProducts.push({
        ...producto,
        sucursal: sucursalesData.find(s => s.id === sucursalId)?.nombre || sucursalId,
        sucursalId,
      });
    });
  });
  return allProducts;
};

export default function InventoryScreen() {
  const [sucursalSeleccionada, setSucursalSeleccionada] = useState(sucursalesData[0]);
  const [modalVisible, setModalVisible] = useState(false);
  const [busqueda, setBusqueda] = useState('');

  // Obtener productos según la sucursal seleccionada
  const getProductos = () => {
    if (sucursalSeleccionada.id === 'all') {
      return getAllProducts();
    }
    return inventarioData[sucursalSeleccionada.id] || [];
  };

  const productos = getProductos();

  // Filtrar por búsqueda
  const productosFiltrados = productos.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.codigo.toLowerCase().includes(busqueda.toLowerCase())
  );

  // Estadísticas
  const totalProductos = productosFiltrados.length;
  const productosBajoStock = productosFiltrados.filter(p => p.stock <= p.stockMinimo).length;
  const productosSinStock = productosFiltrados.filter(p => p.stock === 0).length;

  const getStockStatus = (stock, stockMinimo) => {
    if (stock === 0) return 'sin_stock';
    if (stock <= stockMinimo) return 'bajo';
    return 'normal';
  };

  const renderProducto = ({ item }) => {
    const stockStatus = getStockStatus(item.stock, item.stockMinimo);

    return (
      <View style={[
        styles.productoCard,
        stockStatus === 'bajo' && styles.productoCardBajo,
        stockStatus === 'sin_stock' && styles.productoCardSinStock,
      ]}>
        {/* Indicador de estado */}
        {(stockStatus === 'bajo' || stockStatus === 'sin_stock') && (
          <View style={[
            styles.statusIndicator,
            stockStatus === 'sin_stock' ? styles.statusSinStock : styles.statusBajo
          ]} />
        )}

        <View style={styles.productoHeader}>
          <View style={styles.productoInfo}>
            <Text style={styles.productoCodigo}>{item.codigo}</Text>
            <Text style={styles.productoNombre} numberOfLines={1}>{item.nombre}</Text>
          </View>
          <View style={[
            styles.stockBadge,
            stockStatus === 'sin_stock' && styles.stockBadgeSinStock,
            stockStatus === 'bajo' && styles.stockBadgeBajo,
            stockStatus === 'normal' && styles.stockBadgeNormal,
          ]}>
            <Ionicons
              name={stockStatus === 'normal' ? 'checkmark-circle' : 'warning'}
              size={14}
              color={stockStatus === 'normal' ? colors.success : stockStatus === 'sin_stock' ? '#DC2626' : '#F59E0B'}
            />
            <Text style={[
              styles.stockBadgeText,
              stockStatus === 'sin_stock' && styles.stockTextSinStock,
              stockStatus === 'bajo' && styles.stockTextBajo,
              stockStatus === 'normal' && styles.stockTextNormal,
            ]}>
              {stockStatus === 'sin_stock' ? 'Sin Stock' : stockStatus === 'bajo' ? 'Bajo' : 'OK'}
            </Text>
          </View>
        </View>

        <View style={styles.productoBody}>
          <View style={styles.productoCategoria}>
            <Ionicons name="pricetag-outline" size={14} color={colors.gray} />
            <Text style={styles.categoriaText}>{item.categoria}</Text>
          </View>
          {sucursalSeleccionada.id === 'all' && (
            <View style={styles.productoSucursal}>
              <Ionicons name="business-outline" size={14} color={colors.primary} />
              <Text style={styles.sucursalText}>{item.sucursal}</Text>
            </View>
          )}
        </View>

        <View style={styles.productoFooter}>
          <View style={styles.stockInfo}>
            <Text style={styles.stockLabel}>Stock Actual</Text>
            <Text style={[
              styles.stockValue,
              (stockStatus === 'bajo' || stockStatus === 'sin_stock') && styles.stockValueCritical
            ]}>
              {item.stock}
            </Text>
          </View>
          <View style={styles.stockInfo}>
            <Text style={styles.stockLabel}>Mínimo</Text>
            <Text style={styles.stockMinValue}>{item.stockMinimo}</Text>
          </View>
          <View style={styles.stockInfo}>
            <Text style={styles.stockLabel}>Precio</Text>
            <Text style={styles.precioValue}>Bs. {item.precio.toFixed(2)}</Text>
          </View>
        </View>

        {/* Barra de progreso del stock */}
        <View style={styles.stockBarContainer}>
          <View
            style={[
              styles.stockBar,
              {
                width: `${Math.min((item.stock / item.stockMinimo) * 100, 100)}%`,
                backgroundColor: stockStatus === 'sin_stock' ? colors.danger :
                  stockStatus === 'bajo' ? colors.warning : colors.success,
              }
            ]}
          />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>Inventario</Text>
            <Text style={styles.headerSubtitle}>Control de stock por sucursal</Text>
          </View>
          <TouchableOpacity style={styles.refreshBtn}>
            <Ionicons name="refresh-outline" size={24} color={colors.white} />
          </TouchableOpacity>
        </View>

        {/* Selector de Sucursal */}
        <TouchableOpacity
          style={styles.sucursalSelector}
          onPress={() => setModalVisible(true)}
        >
          <View style={styles.selectorLeft}>
            <Ionicons name="business" size={22} color={colors.primary} />
            <Text style={styles.selectorText}>{sucursalSeleccionada.nombre}</Text>
          </View>
          <Ionicons name="chevron-down" size={22} color={colors.gray} />
        </TouchableOpacity>
      </View>

      {/* Estadísticas */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="cube" size={24} color={colors.primary} />
          <Text style={styles.statValue}>{totalProductos}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={[styles.statCard, styles.statCardWarning]}>
          <Ionicons name="warning" size={24} color={colors.warning} />
          <Text style={[styles.statValue, { color: colors.warning }]}>{productosBajoStock}</Text>
          <Text style={styles.statLabel}>Bajo Stock</Text>
        </View>
        <View style={[styles.statCard, styles.statCardDanger]}>
          <Ionicons name="alert-circle" size={24} color={colors.danger} />
          <Text style={[styles.statValue, { color: colors.danger }]}>{productosSinStock}</Text>
          <Text style={styles.statLabel}>Sin Stock</Text>
        </View>
      </View>

      {/* Búsqueda */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={colors.gray} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por nombre o código..."
          placeholderTextColor={colors.gray}
          value={busqueda}
          onChangeText={setBusqueda}
        />
        {busqueda.length > 0 && (
          <TouchableOpacity onPress={() => setBusqueda('')}>
            <Ionicons name="close-circle" size={20} color={colors.gray} />
          </TouchableOpacity>
        )}
      </View>

      {/* Lista de Productos */}
      <FlatList
        data={productosFiltrados}
        keyExtractor={(item, index) => `${item.codigo}-${index}`}
        renderItem={renderProducto}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="cube-outline" size={60} color={colors.gray} />
            <Text style={styles.emptyText}>No se encontraron productos</Text>
          </View>
        }
      />

      {/* Modal Selector de Sucursal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Seleccionar Sucursal</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={colors.gray} />
              </TouchableOpacity>
            </View>

            <ScrollView>
              {sucursalesData.map((sucursal) => (
                <TouchableOpacity
                  key={sucursal.id}
                  style={[
                    styles.modalItem,
                    sucursalSeleccionada.id === sucursal.id && styles.modalItemSelected
                  ]}
                  onPress={() => {
                    setSucursalSeleccionada(sucursal);
                    setModalVisible(false);
                  }}
                >
                  <Ionicons
                    name={sucursal.id === 'all' ? 'globe-outline' : 'business-outline'}
                    size={22}
                    color={sucursalSeleccionada.id === sucursal.id ? colors.primary : colors.gray}
                  />
                  <Text style={[
                    styles.modalItemText,
                    sucursalSeleccionada.id === sucursal.id && styles.modalItemTextSelected
                  ]}>
                    {sucursal.nombre}
                  </Text>
                  {sucursalSeleccionada.id === sucursal.id && (
                    <Ionicons name="checkmark-circle" size={22} color={colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.grayLight,
  },
  header: {
    backgroundColor: colors.primary,
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.secondary,
    marginTop: 2,
  },
  refreshBtn: {
    padding: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 10,
  },
  sucursalSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 14,
  },
  selectorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectorText: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.black,
    marginLeft: 10,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: -10,
    marginBottom: 15,
  },
  statCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    width: '31%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  statCardWarning: {
    borderLeftWidth: 3,
    borderLeftColor: colors.warning,
  },
  statCardDanger: {
    borderLeftWidth: 3,
    borderLeftColor: colors.danger,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 5,
  },
  statLabel: {
    fontSize: 11,
    color: colors.gray,
    marginTop: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    marginHorizontal: 20,
    paddingHorizontal: 15,
    height: 48,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.black,
    marginLeft: 10,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  productoCard: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden',
  },
  productoCardBajo: {
    backgroundColor: '#FFFBEB',
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  productoCardSinStock: {
    backgroundColor: '#FEF2F2',
    borderLeftWidth: 4,
    borderLeftColor: '#EF4444',
  },
  statusIndicator: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderLeftWidth: 30,
    borderTopWidth: 30,
    borderLeftColor: 'transparent',
  },
  statusSinStock: {
    borderTopColor: colors.danger,
  },
  statusBajo: {
    borderTopColor: colors.warning,
  },
  productoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  productoInfo: {
    flex: 1,
    marginRight: 10,
  },
  productoCodigo: {
    fontSize: 12,
    color: colors.gray,
    marginBottom: 2,
  },
  productoNombre: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.black,
  },
  stockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  stockBadgeSinStock: {
    backgroundColor: '#FEE2E2',
  },
  stockBadgeBajo: {
    backgroundColor: '#FEF3C7',
  },
  stockBadgeNormal: {
    backgroundColor: '#D1FAE5',
  },
  stockBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 4,
  },
  stockTextSinStock: {
    color: '#DC2626',
  },
  stockTextBajo: {
    color: '#D97706',
  },
  stockTextNormal: {
    color: '#059669',
  },
  productoBody: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    flexWrap: 'wrap',
    gap: 10,
  },
  productoCategoria: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoriaText: {
    fontSize: 13,
    color: colors.gray,
    marginLeft: 5,
  },
  productoSucursal: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  sucursalText: {
    fontSize: 12,
    color: colors.primary,
    marginLeft: 5,
    fontWeight: '500',
  },
  productoFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.grayLight,
  },
  stockInfo: {
    alignItems: 'center',
  },
  stockLabel: {
    fontSize: 11,
    color: colors.gray,
    marginBottom: 2,
  },
  stockValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.black,
  },
  stockValueCritical: {
    color: colors.danger,
  },
  stockMinValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.gray,
  },
  precioValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  stockBarContainer: {
    height: 4,
    backgroundColor: colors.grayLight,
    borderRadius: 2,
    marginTop: 12,
    overflow: 'hidden',
  },
  stockBar: {
    height: '100%',
    borderRadius: 2,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 16,
    color: colors.gray,
    marginTop: 10,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingBottom: 30,
    maxHeight: '60%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.grayLight,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.black,
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.grayLight,
  },
  modalItemSelected: {
    backgroundColor: colors.accent,
  },
  modalItemText: {
    flex: 1,
    fontSize: 16,
    color: colors.black,
    marginLeft: 12,
  },
  modalItemTextSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
});
