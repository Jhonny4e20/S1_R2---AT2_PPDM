import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function ContatoScreen() {
  return (
    <View style={styles.container}>

      <View style={styles.card}>
        <Text style={styles.title}>Contato</Text>

        <View style={styles.item}>
          <Icon name="phone" size={20} color="#5E239D" />
          <Text>(19) 3828-9450 </Text>
        </View>

        <View style={styles.item}>
          <Icon name="chat" size={20} color="#5E239D" />
          <Text>(19) 99962-7855</Text>
        </View>

        <View style={styles.item}>
          <Icon name="location-on" size={20} color="#5E239D" />
          <Text>Av. Rebouças, 3965 - Jardim São Carlos - Sumaré/SP - CEP 13170-023</Text>
        </View>

        <View style={styles.item}>
          <Icon name="description" size={20} color="#5E239D" />
          <Text>03.774.819/0086-93</Text>
        </View>

        <Text style={styles.extra}>
          "Colecione o impossível"
        </Text>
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
    elevation: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#5E239D',
  },
  item: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  extra: {
    marginTop: 20,
    color: '#F61067',
    fontWeight: 'bold',
  },
});