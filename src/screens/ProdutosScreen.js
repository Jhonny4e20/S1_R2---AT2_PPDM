import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  Alert, ScrollView, Image
} from 'react-native';

export default function ProdutosScreen() {

  const [quantidades, setQuantidades] = useState([1, 1, 1, 1, 1]);

  const alterarQuantidade = (index, tipo) => {
    const nova = [...quantidades];
    if (tipo === 'mais') nova[index]++;
    if (tipo === 'menos' && nova[index] > 1) nova[index]--;
    setQuantidades(nova);
  };

  const produtos = [
    {
      nome: 'Tênis Nike Dunk Low SB x "Ben & Jerrys"',
      preco: 829.90,
      imagem: require('../../assets/produtos/DunkLow.png')
    },
    {
      nome: 'J. Balvin x Air Jordan 1 Retro OG High "Colores Y Vibras"',
      preco: 1429.99,
      imagem: require('../../assets/produtos/Jordan1.png')
    },
    {
      nome: 'Tênis Adidas Sambae W X Liberty London',
      preco: 639.90,
      imagem: require('../../assets/produtos/AdidasLow.png')
    },
    {
      nome: 'Tênis Adidas ZX 8000 x Sean Wotherspoon "Superearth"',
      preco: 1433.94,
      imagem: require('../../assets/produtos/Adidas2.png')
    },
    {
      nome: 'Tênis New Balance M890TG3 multicolorido',
      preco: 699.90,
      imagem: require('../../assets/produtos/NB.png')
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {produtos.map((produto, index) => (
        <View key={index} style={styles.card}>

          {produto.imagem ? (
            <Image source={produto.imagem} style={styles.imagem} />
          ) : (
            <View style={styles.imagem}>
              <Text>ADICIONAR IMAGEM</Text>
            </View>
          )}

          <Text style={styles.nome}>{produto.nome}</Text>
          <Text>R$ {produto.preco}</Text>
          <Text style={styles.pix}>
            PIX: R$ {(produto.preco * 0.9).toFixed(2)}
          </Text>

          <View style={styles.qtdContainer}>
            <TouchableOpacity onPress={() => alterarQuantidade(index, 'menos')}>
              <Text style={styles.qtdBtn}>-</Text>
            </TouchableOpacity>

            <Text>{quantidades[index]}</Text>

            <TouchableOpacity onPress={() => alterarQuantidade(index, 'mais')}>
              <Text style={styles.qtdBtn}>+</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() => Alert.alert('Sucesso', 'Adicionado ao carrinho')}
          >
            <Text style={{ color: '#fff' }}>Adicionar</Text>
          </TouchableOpacity>

        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#5E239D',
    padding: 10,
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
    elevation: 5,
  },
  imagem: {
    height: 180,
    width: '100%',
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderRadius: 8,
  },
  nome: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  pix: {
    color: '#00F0B5',
    fontWeight: 'bold',
  },
  qtdContainer: {
    flexDirection: 'row',
    marginVertical: 10,
    gap: 10,
    alignItems: 'center',
  },
  qtdBtn: {
    fontSize: 18,
    backgroundColor: '#F61067',
    color: '#fff',
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#F61067',
    padding: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
});