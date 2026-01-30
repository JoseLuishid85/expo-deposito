import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function ProductEntryScreen() {
  const [formData, setFormData] = useState({
    codigoProducto: '',
    nombreProducto: '',
    categoria: '',
    cantidad: '',
    precioUnitario: '',
    proveedor: '',
    fechaIngreso: '',
    lote: '',
    observaciones: '',
  });

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = () => {
    // Por ahora solo mostramos los datos (sin funcionalidad real)
    console.log('Datos de entrada:', formData);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Ionicons name="arrow-down-circle" size={40} color={colors.white} />
        </View>
        <Text style={styles.headerTitle}>Entrada de Producto</Text>
        <Text style={styles.headerSubtitle}>Registrar nuevo ingreso al inventario</Text>
      </View>

      {/* Formulario */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.formWrapper}
      >
        <ScrollView
          style={styles.formContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.formContent}
        >
          {/* Código y Nombre del Producto */}
          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 0.4 }]}>
              <Text style={styles.label}>Código</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="barcode-outline" size={20} color={colors.gray} />
                <TextInput
                  style={styles.input}
                  placeholder="SKU-001"
                  placeholderTextColor={colors.gray}
                  value={formData.codigoProducto}
                  onChangeText={(v) => handleChange('codigoProducto', v)}
                />
              </View>
            </View>
            <View style={[styles.inputGroup, { flex: 0.6, marginLeft: 10 }]}>
              <Text style={styles.label}>Nombre del Producto</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="cube-outline" size={20} color={colors.gray} />
                <TextInput
                  style={styles.input}
                  placeholder="Nombre del producto"
                  placeholderTextColor={colors.gray}
                  value={formData.nombreProducto}
                  onChangeText={(v) => handleChange('nombreProducto', v)}
                />
              </View>
            </View>
          </View>

          {/* Categoría */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Categoría</Text>
            <TouchableOpacity style={styles.inputContainer}>
              <Ionicons name="pricetag-outline" size={20} color={colors.gray} />
              <Text style={[styles.input, !formData.categoria && styles.placeholder]}>
                {formData.categoria || 'Seleccionar categoría'}
              </Text>
              <Ionicons name="chevron-down" size={20} color={colors.gray} />
            </TouchableOpacity>
          </View>

          {/* Cantidad y Precio */}
          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 0.5 }]}>
              <Text style={styles.label}>Cantidad</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="layers-outline" size={20} color={colors.gray} />
                <TextInput
                  style={styles.input}
                  placeholder="0"
                  placeholderTextColor={colors.gray}
                  keyboardType="numeric"
                  value={formData.cantidad}
                  onChangeText={(v) => handleChange('cantidad', v)}
                />
              </View>
            </View>
            <View style={[styles.inputGroup, { flex: 0.5, marginLeft: 10 }]}>
              <Text style={styles.label}>Precio Unitario (Bs.)</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.currencySymbol}>Bs.</Text>
                <TextInput
                  style={styles.input}
                  placeholder="0.00"
                  placeholderTextColor={colors.gray}
                  keyboardType="decimal-pad"
                  value={formData.precioUnitario}
                  onChangeText={(v) => handleChange('precioUnitario', v)}
                />
              </View>
            </View>
          </View>

          {/* Proveedor */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Proveedor</Text>
            <TouchableOpacity style={styles.inputContainer}>
              <Ionicons name="business-outline" size={20} color={colors.gray} />
              <Text style={[styles.input, !formData.proveedor && styles.placeholder]}>
                {formData.proveedor || 'Seleccionar proveedor'}
              </Text>
              <Ionicons name="chevron-down" size={20} color={colors.gray} />
            </TouchableOpacity>
          </View>

          {/* Fecha y Lote */}
          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 0.5 }]}>
              <Text style={styles.label}>Fecha de Ingreso</Text>
              <TouchableOpacity style={styles.inputContainer}>
                <Ionicons name="calendar-outline" size={20} color={colors.gray} />
                <Text style={[styles.input, !formData.fechaIngreso && styles.placeholder]}>
                  {formData.fechaIngreso || 'DD/MM/AAAA'}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={[styles.inputGroup, { flex: 0.5, marginLeft: 10 }]}>
              <Text style={styles.label}>Número de Lote</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="document-text-outline" size={20} color={colors.gray} />
                <TextInput
                  style={styles.input}
                  placeholder="LOT-001"
                  placeholderTextColor={colors.gray}
                  value={formData.lote}
                  onChangeText={(v) => handleChange('lote', v)}
                />
              </View>
            </View>
          </View>

          {/* Observaciones */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Observaciones</Text>
            <View style={[styles.inputContainer, styles.textAreaContainer]}>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Agregar notas o comentarios..."
                placeholderTextColor={colors.gray}
                multiline
                numberOfLines={3}
                value={formData.observaciones}
                onChangeText={(v) => handleChange('observaciones', v)}
              />
            </View>
          </View>

          {/* Resumen */}
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Resumen de Entrada</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Cantidad:</Text>
              <Text style={styles.summaryValue}>{formData.cantidad || '0'} unidades</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Precio Unit.:</Text>
              <Text style={styles.summaryValue}>Bs. {formData.precioUnitario || '0.00'}</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total:</Text>
              <Text style={styles.totalValue}>
                Bs. {((parseFloat(formData.cantidad) || 0) * (parseFloat(formData.precioUnitario) || 0)).toFixed(2)}
              </Text>
            </View>
          </View>

          {/* Botones */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.cancelButton}>
              <Text style={styles.cancelButtonText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <Ionicons name="checkmark-circle" size={20} color={colors.white} />
              <Text style={styles.submitButtonText}>Registrar Entrada</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
  formWrapper: {
    flex: 1,
  },
  formContainer: {
    flex: 1,
  },
  formContent: {
    padding: 20,
    paddingBottom: 40,
  },
  row: {
    flexDirection: 'row',
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.black,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    borderWidth: 1,
    borderColor: colors.grayLight,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.black,
    marginLeft: 10,
  },
  placeholder: {
    color: colors.gray,
  },
  currencySymbol: {
    fontSize: 15,
    color: colors.gray,
    fontWeight: '500',
  },
  textAreaContainer: {
    height: 90,
    alignItems: 'flex-start',
    paddingTop: 12,
  },
  textArea: {
    textAlignVertical: 'top',
    marginLeft: 0,
  },
  summaryCard: {
    backgroundColor: colors.accent,
    borderRadius: 15,
    padding: 20,
    marginTop: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primaryDark,
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.gray,
  },
  summaryValue: {
    fontSize: 14,
    color: colors.black,
    fontWeight: '500',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: colors.secondary,
    paddingTop: 10,
    marginTop: 5,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primaryDark,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelButton: {
    flex: 0.35,
    backgroundColor: colors.white,
    borderRadius: 12,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray,
  },
  cancelButtonText: {
    color: colors.gray,
    fontSize: 15,
    fontWeight: '500',
  },
  submitButton: {
    flex: 0.65,
    backgroundColor: colors.primary,
    borderRadius: 12,
    height: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  submitButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
  },
});
