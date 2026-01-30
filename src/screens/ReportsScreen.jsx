import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

const tiposReporte = [
  { id: 'inventario', nombre: 'Inventario General', icono: 'cube-outline', color: colors.primary },
  { id: 'entradas', nombre: 'Reporte de Entradas', icono: 'arrow-down-circle-outline', color: colors.success },
  { id: 'salidas', nombre: 'Reporte de Salidas', icono: 'arrow-up-circle-outline', color: colors.warning },
  { id: 'sucursales', nombre: 'Por Sucursal', icono: 'business-outline', color: colors.info },
];

export default function ReportsScreen() {
  const [tipoSeleccionado, setTipoSeleccionado] = useState('inventario');
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Ionicons name="bar-chart" size={40} color={colors.white} />
        </View>
        <Text style={styles.headerTitle}>Reportes</Text>
        <Text style={styles.headerSubtitle}>Genera informes personalizados</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Tipo de Reporte */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tipo de Reporte</Text>
          <View style={styles.tiposGrid}>
            {tiposReporte.map((tipo) => (
              <TouchableOpacity
                key={tipo.id}
                style={[
                  styles.tipoCard,
                  tipoSeleccionado === tipo.id && styles.tipoCardActive
                ]}
                onPress={() => setTipoSeleccionado(tipo.id)}
              >
                <View style={[styles.tipoIconContainer, { backgroundColor: tipo.color + '20' }]}>
                  <Ionicons name={tipo.icono} size={28} color={tipo.color} />
                </View>
                <Text style={[
                  styles.tipoNombre,
                  tipoSeleccionado === tipo.id && styles.tipoNombreActive
                ]}>
                  {tipo.nombre}
                </Text>
                {tipoSeleccionado === tipo.id && (
                  <View style={styles.checkIcon}>
                    <Ionicons name="checkmark-circle" size={22} color={colors.primary} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Rango de Fechas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Rango de Fechas</Text>
          <View style={styles.fechasContainer}>
            <View style={styles.fechaInput}>
              <Text style={styles.fechaLabel}>Desde</Text>
              <TouchableOpacity style={styles.datePickerBtn}>
                <Ionicons name="calendar-outline" size={20} color={colors.primary} />
                <Text style={styles.dateText}>
                  {fechaInicio || 'DD/MM/AAAA'}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.fechaDivider}>
              <Ionicons name="arrow-forward" size={20} color={colors.gray} />
            </View>
            <View style={styles.fechaInput}>
              <Text style={styles.fechaLabel}>Hasta</Text>
              <TouchableOpacity style={styles.datePickerBtn}>
                <Ionicons name="calendar-outline" size={20} color={colors.primary} />
                <Text style={styles.dateText}>
                  {fechaFin || 'DD/MM/AAAA'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Accesos rápidos de fecha */}
          <View style={styles.quickDates}>
            <TouchableOpacity style={styles.quickDateBtn}>
              <Text style={styles.quickDateText}>Hoy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickDateBtn}>
              <Text style={styles.quickDateText}>Esta semana</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickDateBtn}>
              <Text style={styles.quickDateText}>Este mes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickDateBtn, styles.quickDateBtnActive]}>
              <Text style={styles.quickDateTextActive}>Último mes</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Filtros Adicionales */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Filtros Adicionales</Text>

          {/* Sucursal */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Sucursal</Text>
            <TouchableOpacity style={styles.filterSelect}>
              <Ionicons name="business-outline" size={20} color={colors.gray} />
              <Text style={styles.filterSelectText}>Todas las sucursales</Text>
              <Ionicons name="chevron-down" size={20} color={colors.gray} />
            </TouchableOpacity>
          </View>

          {/* Categoría */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Categoría de Producto</Text>
            <TouchableOpacity style={styles.filterSelect}>
              <Ionicons name="pricetag-outline" size={20} color={colors.gray} />
              <Text style={styles.filterSelectText}>Todas las categorías</Text>
              <Ionicons name="chevron-down" size={20} color={colors.gray} />
            </TouchableOpacity>
          </View>

          {/* Estado */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Estado</Text>
            <TouchableOpacity style={styles.filterSelect}>
              <Ionicons name="flag-outline" size={20} color={colors.gray} />
              <Text style={styles.filterSelectText}>Todos los estados</Text>
              <Ionicons name="chevron-down" size={20} color={colors.gray} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Formato de Exportación */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Formato de Exportación</Text>
          <View style={styles.formatosContainer}>
            <TouchableOpacity style={[styles.formatoBtn, styles.formatoBtnActive]}>
              <Ionicons name="document-text" size={24} color={colors.primary} />
              <Text style={styles.formatoTextActive}>PDF</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.formatoBtn}>
              <Ionicons name="grid-outline" size={24} color={colors.gray} />
              <Text style={styles.formatoText}>Excel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.formatoBtn}>
              <Ionicons name="print-outline" size={24} color={colors.gray} />
              <Text style={styles.formatoText}>Imprimir</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Vista Previa */}
        <View style={styles.previewCard}>
          <View style={styles.previewHeader}>
            <Ionicons name="eye-outline" size={24} color={colors.primary} />
            <Text style={styles.previewTitle}>Vista Previa del Reporte</Text>
          </View>
          <View style={styles.previewContent}>
            <View style={styles.previewItem}>
              <Text style={styles.previewLabel}>Tipo:</Text>
              <Text style={styles.previewValue}>
                {tiposReporte.find(t => t.id === tipoSeleccionado)?.nombre}
              </Text>
            </View>
            <View style={styles.previewItem}>
              <Text style={styles.previewLabel}>Período:</Text>
              <Text style={styles.previewValue}>Último mes</Text>
            </View>
            <View style={styles.previewItem}>
              <Text style={styles.previewLabel}>Registros estimados:</Text>
              <Text style={styles.previewValue}>~245 registros</Text>
            </View>
          </View>
        </View>

        {/* Botón Generar */}
        <TouchableOpacity style={styles.generateButton}>
          <Ionicons name="document-text" size={22} color={colors.white} />
          <Text style={styles.generateButtonText}>Generar Reporte</Text>
        </TouchableOpacity>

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
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.black,
    marginBottom: 12,
  },
  tiposGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tipoCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  tipoCardActive: {
    borderColor: colors.primary,
    backgroundColor: colors.accent,
  },
  tipoIconContainer: {
    width: 55,
    height: 55,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  tipoNombre: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.gray,
    textAlign: 'center',
  },
  tipoNombreActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  checkIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  fechasContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  fechaInput: {
    flex: 1,
  },
  fechaLabel: {
    fontSize: 12,
    color: colors.gray,
    marginBottom: 5,
  },
  datePickerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.grayLight,
    borderRadius: 10,
    padding: 10,
  },
  dateText: {
    fontSize: 14,
    color: colors.black,
    marginLeft: 8,
  },
  fechaDivider: {
    paddingHorizontal: 10,
    paddingTop: 15,
  },
  quickDates: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  quickDateBtn: {
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.grayLight,
  },
  quickDateBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  quickDateText: {
    fontSize: 13,
    color: colors.gray,
  },
  quickDateTextActive: {
    fontSize: 13,
    color: colors.white,
    fontWeight: '500',
  },
  filterGroup: {
    marginBottom: 12,
  },
  filterLabel: {
    fontSize: 13,
    color: colors.gray,
    marginBottom: 6,
  },
  filterSelect: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.grayLight,
  },
  filterSelectText: {
    flex: 1,
    fontSize: 15,
    color: colors.black,
    marginLeft: 10,
  },
  formatosContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  formatoBtn: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  formatoBtnActive: {
    borderColor: colors.primary,
    backgroundColor: colors.accent,
  },
  formatoText: {
    fontSize: 13,
    color: colors.gray,
    marginTop: 5,
  },
  formatoTextActive: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
    marginTop: 5,
  },
  previewCard: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginLeft: 10,
  },
  previewContent: {},
  previewItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  previewLabel: {
    fontSize: 14,
    color: colors.gray,
  },
  previewValue: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.black,
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 15,
    padding: 18,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  generateButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
});
