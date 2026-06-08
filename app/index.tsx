import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { router } from 'expo-router';

export default function LoginScreen() {
  // useState es un Hook que nos permite guardar y actualizar datos en nuestra pantalla.
  // email: la variable que tiene el valor actual.
  // setEmail: la función que usamos para cambiar ese valor.
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Función que se ejecuta cuando el usuario presiona el botón "Iniciar Sesión"
  const handleLogin = () => {
    // .trim() elimina los espacios vacíos al principio y al final del texto.
    if (email.trim() === '' || password.trim() === '') {
      Alert.alert('Campos incompletos', 'Por favor, llena todos los campos para continuar.');
      return;
    }

    // Simulación de un inicio de sesión básico con credenciales hardcodeadas (fijas)
    if (email === 'alumno@ejemplo.com' && password === '123456') {
      // Navegamos de inmediato a la pantalla principal. 
      // Esto funciona perfectamente tanto en celulares (iOS/Android) como en la Web.
      router.replace('/(tabs)/home');
    } else {
      Alert.alert(
        'Error de credenciales',
        'El usuario o la contraseña son incorrectos.\n\nTip: Usa alumno@ejemplo.com y 123456'
      );
    }
  };

  return (
    // SafeAreaView asegura que el contenido no se encime con la barra de estado o "notch" del teléfono.
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.content}>
        
        {/* Sección de Encabezado */}
        <View style={styles.headerContainer}>
          <Text style={styles.title}>¡Hola de nuevo!</Text>
          <Text style={styles.subtitle}>Inicia sesión para acceder a tu panel</Text>
        </View>

        {/* Caja del Formulario */}
        <View style={styles.formContainer}>
          
          {/* Campo de Correo */}
          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput
            style={styles.input}
            placeholder="correo@ejemplo.com"
            placeholderTextColor="#9ca3af"
            value={email}
            onChangeText={(text) => setEmail(text)} // onChangeText actualiza nuestro estado 'email' cada vez que escribimos
            keyboardType="email-address" // Muestra el teclado optimizado para ingresar correos (con el @ visible)
            autoCapitalize="none" // Evita que el celular ponga la primera letra en mayúscula automáticamente
            autoCorrect={false}
          />

          {/* Campo de Contraseña */}
          <Text style={styles.label}>Contraseña</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="#9ca3af"
            value={password}
            onChangeText={(text) => setPassword(text)} // actualiza nuestro estado 'password'
            secureTextEntry={true} // Oculta el texto para que aparezcan puntos o asteriscos
            autoCapitalize="none"
            autoCorrect={false}
          />

          {/* Botón de Iniciar Sesión */}
          {/* TouchableOpacity es un botón personalizable que brilla o disminuye su opacidad cuando se presiona */}
          <TouchableOpacity 
            style={styles.button} 
            onPress={handleLogin} 
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Iniciar Sesión</Text>
          </TouchableOpacity>
        </View>

        {/* Sección de información con credenciales de prueba */}
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            Credenciales de prueba:
          </Text>
          <Text style={styles.credText}>
            Usuario: <Text style={styles.boldText}>alumno@ejemplo.com</Text>
          </Text>
          <Text style={styles.credText}>
            Contraseña: <Text style={styles.boldText}>123456</Text>
          </Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

// StyleSheet.create es la forma estándar de definir estilos en React Native (similar a CSS en web)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb', // Un fondo gris muy claro para un aspecto limpio
  },
  content: {
    flex: 1,
    justifyContent: 'center', // Centra verticalmente el contenido
    paddingHorizontal: 24, // Agrega margen a los lados
  },
  headerContainer: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827', // Gris muy oscuro, casi negro
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280', // Gris medio para el subtítulo
    textAlign: 'center',
  },
  formContainer: {
    backgroundColor: '#ffffff', // Fondo blanco para resaltar el formulario
    padding: 24,
    borderRadius: 16,
    // Sombra para iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    // Sombra para Android
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f3f4f6', // Fondo gris suave dentro del input
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    color: '#111827',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb', // Borde gris claro
  },
  button: {
    backgroundColor: '#4f46e5', // Color violeta/índigo moderno para el botón principal
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerContainer: {
    marginTop: 40,
    alignItems: 'center',
    backgroundColor: '#eef2ff', // Fondo color azulado muy claro
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e7ff',
  },
  footerText: {
    fontSize: 13,
    color: '#4f46e5',
    fontWeight: '600',
    marginBottom: 4,
  },
  credText: {
    fontSize: 13,
    color: '#4b5563',
    marginTop: 2,
  },
  boldText: {
    fontWeight: 'bold',
  },
});
