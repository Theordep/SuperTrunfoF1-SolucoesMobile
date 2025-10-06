// app/(tabs)/index.tsx

import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

// Importando nossos dados. Como o arquivo é .js e estamos em um .tsx,
// pode ser necessário ajustar as configurações do tsconfig, mas o Expo geralmente lida com isso.
// O '../../' volta duas pastas para chegar na raiz do projeto.
import { pilots } from '../../pilots.js';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>Super Trunfo F1 🏎️</Text>
        </View>

        {/* Usamos .map() para percorrer a lista de pilotos e criar uma carta para cada um */}
        {pilots.map((pilot) => (
          <View key={pilot.id} style={styles.card}>
            <Image source={{ uri: pilot.image }} style={styles.pilotImage} />
            <View style={styles.infoContainer}>
              <Text style={styles.pilotName}>{pilot.name}</Text>
              <Text style={styles.pilotDetail}>
                <Text style={{ fontWeight: 'bold' }}>Equipe:</Text> {pilot.team}
              </Text>
              <Text style={styles.pilotDetail}>
                <Text style={{ fontWeight: 'bold' }}>País:</Text> {pilot.country}
              </Text>
              <Text style={styles.description}>{pilot.description}</Text>
              <View style={styles.starsContainer}>
                {/* Repete o emoji de estrela de acordo com o número em 'stars' */}
                <Text style={styles.starText}>{'⭐'.repeat(pilot.stars)}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

// Aqui criamos toda a nossa estilização com StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', // Um fundo escuro para destacar as cartas
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  card: {
    backgroundColor: '#2a2a2a',
    borderRadius: 15,
    marginVertical: 10,
    marginHorizontal: 15,
    overflow: 'hidden', // Garante que a imagem não saia das bordas arredondadas
    flexDirection: 'column',
    // Sombra para dar um efeito de elevação no iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    // Sombra para dar um efeito de elevação no Android
    elevation: 8,
  },
  pilotImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  infoContainer: {
    padding: 15,
  },
  pilotName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  pilotDetail: {
    fontSize: 16,
    color: '#dcdcdc',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#a0a0a0',
    marginTop: 10,
    fontStyle: 'italic',
  },
  starsContainer: {
    marginTop: 12,
    alignItems: 'flex-start',
  },
  starText: {
    fontSize: 20,
  },
});