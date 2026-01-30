import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

// Productos de ejemplo agregados a la salida
const productosEjemplo = [
  { id: '1', nombre: 'Producto A', cantidad: 5, precio: 150.00 },
  { id: '2', nombre: 'Producto B', cantidad: 3, precio: 280.00 },
  { id: '3', nombre: 'Producto C', cantidad: 10, precio: 45.00 },
];

export default function ProductOutputScreen() {
  const [sucursal, setSucursal] = useState('');
  const [productos, setProductos] = useState(productosEjemplo);
  const [busqueda, setBusqueda] = useState('');

  const calcularSubtotal = () => {
    return productos.reduce((acc, p) => acc + (p.cantidad * p.precio), 0);
  };

  const ProductoItem = ({ item, index }) => (
    <View style={styles.productoItem}>
      <View style={styles.productoInfo}>
        <Text style={styles.productoNumero}>{index + 1}</Text>
        <View style={styles.productoDetalles}>
          <Text style={styles.productoNombre}>{item.nombre}</Text>
          <Text style={styles.productoPrecio}>Bs. {item.precio.toFixed(2)} c/u</Text>
        </View>
      </View>
      <View style={styles.productoAcciones}>
        <View style={styles.cantidadContainer}>
          <TouchableOpacity style={styles.cantidadBtn}>
            <Ionicons name="remove" size={16} color={colors.primary} />
          </TouchableOpacity>
          <Text style={styles.cantidadText}>{item.cantidad}</Text>
          <TouchableOpacity style={styles.cantidadBtn}>
            <Ionicons name="add" size={16} color={colors.primary} />
          </TouchableOpacity>
        </View>
        <Text style={styles.productoTotal}>
          Bs. {(item.cantidad * item.precio).toFixed(2)}
        </Text>
        <TouchableOpacity style={styles.deleteBtn}>
          <Ionicons name="trash-outline" size={18} color={colors.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Ionicons name="arrow-up-circle" size={40} color={colors.white} />
        </View>
        <Text style={styles.headerTitle}>Salida de Producto</Text>
        <Text style={styles.headerSubtitle}>Despacho hacia sucursales</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Información de la Factura */}
        <View style={styles.facturaHeader}>
          <View style={styles.facturaInfo}>
            <Text style={styles.facturaLabel}>N° de Salida</Text>
            <Text style={styles.facturaNumero}>SAL-00125</Text>
          </View>
          <View style={styles.facturaInfo}>
            <Text style={styles.facturaLabel}>Fecha</Text>
            <Text style={styles.facturaFecha}>30/01/2026</Text>
          </View>
        </View>

        {/* Selección de Sucursal */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sucursal de Destino</Text>
          <TouchableOpacity style={styles.selectContainer}>
            <Ionicons name="business" size={22} color={colors.primary} />
            <Text style={[styles.selectText, !sucursal && styles.placeholder]}>
              {sucursal || 'Seleccionar sucursal'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={colors.gray} />
          </TouchableOpacity>
        </View>

        {/* Buscar y Agregar Productos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Agregar Productos</Text>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color={colors.gray} />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar producto por código o nombre..."
              placeholderTextColor={colors.gray}
              value={busqueda}
              onChangeText={setBusqueda}
            />
            <TouchableOpacity style={styles.scanBtn}>
              <Ionicons name="barcode-outline" size={22} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Lista de Productos */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Productos en Salida</Text>
            <Text style={styles.itemCount}>{productos.length} items</Text>
          </View>

          <View style={styles.productosLista}>
            {/* Encabezado de la tabla */}
            <View style={styles.tablaHeader}>
              <Text style={[styles.tablaHeaderText, { flex: 0.5 }]}>#</Text>
              <Text style={[styles.tablaHeaderText, { flex: 2 }]}>Producto</Text>
              <Text style={[styles.tablaHeaderText, { flex: 1 }]}>Cant.</Text>
              <Text style={[styles.tablaHeaderText, { flex: 1.2 }]}>Total</Text>
              <Text style={[styles.tablaHeaderText, { flex: 0.5 }]}></Text>
            </View>

            {productos.map((item, index) => (
              <ProductoItem key={item.id} item={item} index={index} />
            ))}

            {/* Agregar más productos */}
            <TouchableOpacity style={styles.agregarProductoBtn}>
              <Ionicons name="add-circle" size={24} color={colors.primary} />
              <Text style={styles.agregarProductoText}>Agregar otro producto</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Resumen de la Factura */}
        <View style={styles.resumenCard}>
          <Text style={styles.resumenTitle}>Resumen de Salida</Text>

          <View style={styles.resumenRow}>
            <Text style={styles.resumenLabel}>Subtotal</Text>
            <Text style={styles.resumenValue}>Bs. {calcularSubtotal().toFixed(2)}</Text>
          </View>

          <View style={styles.resumenRow}>
            <Text style={styles.resumenLabel}>Items</Text>
            <Text style={styles.resumenValue}>{productos.length} productos</Text>
          </View>

          <View style={styles.resumenRow}>
            <Text style={styles.resumenLabel}>Unidades Totales</Text>
            <Text style={styles.resumenValue}>
              {productos.reduce((acc, p) => acc + p.cantidad, 0)} unidades
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.resumenRow}>
            <Text style={styles.totalLabel}>TOTAL A DESPACHAR</Text>
            <Text style={styles.totalValue}>Bs. {calcularSubtotal().toFixed(2)}</Text>
          </View>
        </View>

        {/* Observaciones */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Observaciones</Text>
          <View style={styles.observacionesContainer}>
            <TextInput
              style={styles.observacionesInput}
              placeholder="Agregar notas para el despacho..."
              placeholderTextColor={colors.gray}
              multiline
              numberOfLines={3}
            />
          </View>
        </View>

        {/* Botones de Acción */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.draftButton}>
            <Ionicons name="save-outline" size={20} color={colors.primary} />
            <Text style={styles.draftButtonText}>Guardar Borrador</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.submitButton}>
            <Ionicons name="paper-plane" size={20} color={colors.white} />
            <Text style={styles.submitButtonText}>Procesar Salida</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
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
    paddingBottom: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerIcon: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 50,
    padding: 15,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.white,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.secondary,
    marginTop: 5,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  facturaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  facturaInfo: {
    alignItems: 'center',
  },
  facturaLabel: {
    fontSize: 12,
    color: colors.gray,
    marginBottom: 5,
  },
  facturaNumero: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  facturaFecha: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.black,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.black,
    marginBottom: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemCount: {
    fontSize: 14,
    color: colors.gray,
  },
  selectContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: colors.grayLight,
  },
  selectText: {
    flex: 1,
    fontSize: 15,
    color: colors.black,
    marginLeft: 12,
  },
  placeholder: {
    color: colors.gray,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.grayLight,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.black,
    marginLeft: 10,
  },
  scanBtn: {
    padding: 5,
  },
  productosLista: {
    backgroundColor: colors.white,
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  tablaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.secondary,
  },
  tablaHeaderText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primaryDark,
  },
  productoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.grayLight,
  },
  productoInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 2.5,
  },
  productoNumero: {
    width: 25,
    fontSize: 14,
    color: colors.gray,
  },
  productoDetalles: {
    flex: 1,
  },
  productoNombre: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.black,
  },
  productoPrecio: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 2,
  },
  productoAcciones: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 2.5,
    justifyContent: 'flex-end',
  },
  cantidadContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.grayLight,
    borderRadius: 8,
    marginRight: 10,
  },
  cantidadBtn: {
    padding: 6,
  },
  cantidadText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
    paddingHorizontal: 10,
  },
  productoTotal: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
    width: 80,
    textAlign: 'right',
  },
  deleteBtn: {
    padding: 5,
    marginLeft: 5,
  },
  agregarProductoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: colors.grayLight,
  },
  agregarProductoText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
    marginLeft: 8,
  },
  resumenCard: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  resumenTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 15,
  },
  resumenRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  resumenLabel: {
    fontSize: 14,
    color: colors.gray,
  },
  resumenValue: {
    fontSize: 14,
    color: colors.black,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: colors.grayLight,
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primaryDark,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  observacionesContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: colors.grayLight,
  },
  observacionesInput: {
    fontSize: 15,
    color: colors.black,
    textAlignVertical: 'top',
    minHeight: 70,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  draftButton: {
    flex: 0.4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  draftButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  submitButton: {
    flex: 0.6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 15,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  submitButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
});
