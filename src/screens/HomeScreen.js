import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Image
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <Image
          source={require('../../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Maluco's Sneakers</Text>

        <Text style={styles.description}>
          Onde o estilo é insano.
          Sneakers exclusivos, coloridos e cheios de personalidade.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Produtos')}
        >
          <Icon name="shopping-bag" size={20} color="#fff" />
          <Text style={styles.buttonText}>Ver Produtos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Contato')}
        >
          <Icon name="contact-phone" size={20} color="#fff" />
          <Text style={styles.buttonText}>Contato</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5E239D',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    width: '100%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 8,
  },
  logo: {
    width: 300,
    height: 300,
    marginBottom: 2,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#5E239D',
  },
  description: {
    textAlign: 'center',
    marginVertical: 15,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#F61067',
    padding: 12,
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 10,
    gap: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});