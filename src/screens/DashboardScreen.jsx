import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

// Datos de ejemplo para las salidas (facturas) con items
const salidasData = [
  {
    id: '001',
    sucursal: 'Sucursal Centro',
    fecha: '30/01/2026',
    hora: '09:30 AM',
    estado: 'entregado',
    items: [
      { producto: 'Arroz Diana 1kg', cantidad: 50, precio: 12.50, subtotal: 625.00 },
      { producto: 'Aceite Girasol 1L', cantidad: 30, precio: 28.00, subtotal: 840.00 },
      { producto: 'Azúcar Refinada 1kg', cantidad: 40, precio: 15.00, subtotal: 600.00 },
      { producto: 'Harina de Trigo 1kg', cantidad: 25, precio: 15.40, subtotal: 385.00 },
    ],
    subtotal: 2450.00,
    total: 2450.00,
  },
  {
    id: '002',
    sucursal: 'Sucursal Norte',
    fecha: '30/01/2026',
    hora: '11:15 AM',
    estado: 'en_transito',
    items: [
      { producto: 'Leche Entera 1L', cantidad: 100, precio: 8.50, subtotal: 850.00 },
      { producto: 'Mantequilla 250g', cantidad: 40, precio: 18.00, subtotal: 720.00 },
      { producto: 'Queso Fresco 500g', cantidad: 20, precio: 12.50, subtotal: 250.00 },
    ],
    subtotal: 1820.00,
    total: 1820.00,
  },
  {
    id: '003',
    sucursal: 'Sucursal Sur',
    fecha: '29/01/2026',
    hora: '03:45 PM',
    estado: 'entregado',
    items: [
      { producto: 'Pasta Espagueti 500g', cantidad: 60, precio: 8.00, subtotal: 480.00 },
      { producto: 'Salsa de Tomate 400g', cantidad: 80, precio: 12.00, subtotal: 960.00 },
      { producto: 'Atún en Lata 170g', cantidad: 100, precio: 15.00, subtotal: 1500.00 },
      { producto: 'Sardinas 125g', cantidad: 50, precio: 5.20, subtotal: 260.00 },
    ],
    subtotal: 3200.00,
    total: 3200.00,
  },
  {
    id: '004',
    sucursal: 'Sucursal Este',
    fecha: '29/01/2026',
    hora: '10:00 AM',
    estado: 'pendiente',
    items: [
      { producto: 'Jabón en Barra', cantidad: 100, precio: 4.50, subtotal: 450.00 },
      { producto: 'Detergente 1kg', cantidad: 30, precio: 17.67, subtotal: 530.00 },
    ],
    subtotal: 980.00,
    total: 980.00,
  },
  {
    id: '005',
    sucursal: 'Sucursal Oeste',
    fecha: '28/01/2026',
    hora: '02:30 PM',
    estado: 'entregado',
    items: [
      { producto: 'Café Molido 500g', cantidad: 50, precio: 35.00, subtotal: 1750.00 },
      { producto: 'Chocolate en Polvo 400g', cantidad: 40, precio: 22.00, subtotal: 880.00 },
      { producto: 'Galletas Surtidas 400g', cantidad: 80, precio: 12.00, subtotal: 960.00 },
      { producto: 'Cereal Integral 350g', cantidad: 30, precio: 18.67, subtotal: 560.00 },
    ],
    subtotal: 4150.00,
    total: 4150.00,
  },
];

const getEstadoStyle = (estado) => {
  switch (estado) {
    case 'entregado':
      return { bg: '#D1FAE5', text: '#059669', label: 'Entregado' };
    case 'en_transito':
      return { bg: '#FEF3C7', text: '#D97706', label: 'En Tránsito' };
    case 'pendiente':
      return { bg: '#FEE2E2', text: '#DC2626', label: 'Pendiente' };
    default:
      return { bg: colors.grayLight, text: colors.gray, label: estado };
  }
};

const FacturaCard = ({ item, isSelected, onPress }) => {
  const estadoStyle = getEstadoStyle(item.estado);
  const totalItems = item.items.reduce((acc, i) => acc + i.cantidad, 0);

  return (
    <TouchableOpacity
      style={[styles.facturaCard, isSelected && styles.facturaCardSelected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header de la factura */}
      <View style={styles.facturaHeader}>
        <View style={styles.facturaIdContainer}>
          <Ionicons name="document-text" size={20} color={colors.primary} />
          <Text style={styles.facturaId}>SAL-{item.id}</Text>
        </View>
        <View style={styles.headerRight}>
          <View style={[styles.estadoBadge, { backgroundColor: estadoStyle.bg }]}>
            <Text style={[styles.estadoText, { color: estadoStyle.text }]}>
              {estadoStyle.label}
            </Text>
          </View>
          <Ionicons
            name={isSelected ? "chevron-up" : "chevron-down"}
            size={20}
            color={colors.gray}
            style={styles.chevronIcon}
          />
        </View>
      </View>

      {/* Contenido de la factura */}
      <View style={styles.facturaBody}>
        <View style={styles.sucursalRow}>
          <Ionicons name="business-outline" size={18} color={colors.gray} />
          <Text style={styles.sucursalText}>{item.sucursal}</Text>
        </View>

        <View style={styles.facturaDetails}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Fecha</Text>
            <Text style={styles.detailValue}>{item.fecha}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Hora</Text>
            <Text style={styles.detailValue}>{item.hora}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Items</Text>
            <Text style={styles.detailValue}>{item.items.length} ({totalItems} uds)</Text>
          </View>
        </View>
      </View>

      {/* Footer de la factura */}
      <View style={styles.facturaFooter}>
        <Text style={styles.totalLabel}>Total:</Text>
        <Text style={styles.totalValue}>Bs. {item.total.toFixed(2)}</Text>
      </View>

      {/* Detalle expandido */}
      {isSelected && (
        <View style={styles.detalleExpandido}>
          <View style={styles.detalleTitleRow}>
            <Ionicons name="list" size={18} color={colors.primary} />
            <Text style={styles.detalleTitle}>Detalle de productos:</Text>
          </View>

          {/* Encabezado de la tabla */}
          <View style={styles.tablaHeader}>
            <Text style={[styles.tablaHeaderText, { flex: 2 }]}>Producto</Text>
            <Text style={[styles.tablaHeaderText, { flex: 0.7, textAlign: 'center' }]}>Cant.</Text>
            <Text style={[styles.tablaHeaderText, { flex: 1, textAlign: 'right' }]}>Precio</Text>
            <Text style={[styles.tablaHeaderText, { flex: 1, textAlign: 'right' }]}>Subtotal</Text>
          </View>

          {/* Items */}
          {item.items.map((producto, index) => (
            <View key={index} style={styles.detalleItem}>
              <Text style={[styles.detalleProducto, { flex: 2 }]} numberOfLines={1}>
                {producto.producto}
              </Text>
              <Text style={[styles.detalleCantidad, { flex: 0.7, textAlign: 'center' }]}>
                {producto.cantidad}
              </Text>
              <Text style={[styles.detallePrecio, { flex: 1, textAlign: 'right' }]}>
                Bs. {producto.precio.toFixed(2)}
              </Text>
              <Text style={[styles.detalleSubtotal, { flex: 1, textAlign: 'right' }]}>
                Bs. {producto.subtotal.toFixed(2)}
              </Text>
            </View>
          ))}

          {/* Totales */}
          <View style={styles.detalleTotales}>
            <View style={styles.detalleTotalRow}>
              <Text style={styles.detalleTotalLabel}>Subtotal:</Text>
              <Text style={styles.detalleTotalValue}>Bs. {item.subtotal.toFixed(2)}</Text>
            </View>
            <View style={[styles.detalleTotalRow, styles.totalFinal]}>
              <Text style={styles.totalFinalLabel}>TOTAL:</Text>
              <Text style={styles.totalFinalValue}>Bs. {item.total.toFixed(2)}</Text>
            </View>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default function DashboardScreen() {
  const [salidaSeleccionada, setSalidaSeleccionada] = useState(null);

  const handleSelectSalida = (item) => {
    setSalidaSeleccionada(salidaSeleccionada?.id === item.id ? null : item);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Bienvenido</Text>
            <Text style={styles.userName}>Administrador</Text>
          </View>
          <TouchableOpacity style={styles.notificationBtn}>
            <Ionicons name="notifications-outline" size={24} color={colors.white} />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationCount}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Resumen de estadísticas */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Ionicons name="cube-outline" size={28} color={colors.primary} />
            <Text style={styles.statValue}>1,234</Text>
            <Text style={styles.statLabel}>Productos</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="arrow-up-circle-outline" size={28} color={colors.success} />
            <Text style={styles.statValue}>156</Text>
            <Text style={styles.statLabel}>Entradas</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="arrow-down-circle-outline" size={28} color={colors.warning} />
            <Text style={styles.statValue}>89</Text>
            <Text style={styles.statLabel}>Salidas</Text>
          </View>
        </View>
      </View>

      {/* Contenido principal */}
      <View style={styles.content}>
        {/* Título de sección */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Salidas Recientes</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>Ver todas</Text>
          </TouchableOpacity>
        </View>

        {/* Lista de facturas/salidas */}
        <FlatList
          data={salidasData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <FacturaCard
              item={item}
              isSelected={salidaSeleccionada?.id === item.id}
              onPress={() => handleSelectSalida(item)}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
      </View>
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
    paddingBottom: 30,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  greeting: {
    fontSize: 14,
    color: colors.secondary,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  notificationBtn: {
    position: 'relative',
    padding: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: colors.danger,
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationCount: {
    color: colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    width: '31%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.black,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    color: colors.gray,
    marginTop: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.black,
  },
  viewAllText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },
  listContainer: {
    paddingBottom: 20,
  },
  facturaCard: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  facturaCardSelected: {
    borderWidth: 2,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.2,
  },
  facturaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  facturaIdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  facturaId: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginLeft: 8,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chevronIcon: {
    marginLeft: 8,
  },
  estadoBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  estadoText: {
    fontSize: 12,
    fontWeight: '500',
  },
  facturaBody: {
    borderTopWidth: 1,
    borderTopColor: colors.grayLight,
    paddingTop: 12,
  },
  sucursalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sucursalText: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.black,
    marginLeft: 8,
  },
  facturaDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 11,
    color: colors.gray,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.black,
  },
  facturaFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.grayLight,
  },
  totalLabel: {
    fontSize: 14,
    color: colors.gray,
    marginRight: 8,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  // Estilos para el detalle expandido
  detalleExpandido: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: colors.secondary,
    backgroundColor: colors.accent,
    marginHorizontal: -15,
    marginBottom: -15,
    padding: 15,
    borderBottomLeftRadius: 13,
    borderBottomRightRadius: 13,
  },
  detalleTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detalleTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
    marginLeft: 8,
  },
  tablaHeader: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.secondary,
    marginBottom: 5,
  },
  tablaHeaderText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primaryDark,
  },
  detalleItem: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.secondary,
  },
  detalleProducto: {
    fontSize: 13,
    color: colors.black,
  },
  detalleCantidad: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.black,
  },
  detallePrecio: {
    fontSize: 12,
    color: colors.gray,
  },
  detalleSubtotal: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.black,
  },
  detalleTotales: {
    marginTop: 10,
    paddingTop: 10,
  },
  detalleTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  detalleTotalLabel: {
    fontSize: 13,
    color: colors.gray,
  },
  detalleTotalValue: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.black,
  },
  totalFinal: {
    marginTop: 5,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.primary,
  },
  totalFinalLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.primaryDark,
  },
  totalFinalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
});
