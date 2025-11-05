import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { getCharacterById } from '../services/api';

const CharacterDetailScreen = ({ route }) => {
  const { characterId } = route.params;
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCharacterDetails();
  }, [characterId]);

  const loadCharacterDetails = async () => {
    try {
      setLoading(true);
      const data = await getCharacterById(characterId);
      setCharacter(data);
    } catch (error) {
      Alert.alert(
        'Erro',
        'Não foi possível carregar os detalhes do personagem.',
        [{ text: 'OK' }]
      );
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'alive':
        return '#55cc44';
      case 'dead':
        return '#d63d2e';
      default:
        return '#9e9e9e';
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#00b4d8" />
        <Text style={styles.loadingText}>Carregando detalhes...</Text>
      </View>
    );
  }

  if (!character) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Personagem não encontrado</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: character.image }} style={styles.image} />
      </View>
      
      <View style={styles.detailsContainer}>
        <Text style={styles.name}>{character.name}</Text>
        
        <View style={styles.statusContainer}>
          <View 
            style={[
              styles.statusIndicator, 
              { backgroundColor: getStatusColor(character.status) }
            ]} 
          />
          <Text style={styles.status}>{character.status}</Text>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Informações Básicas</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Espécie:</Text>
            <Text style={styles.value}>{character.species}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Gênero:</Text>
            <Text style={styles.value}>{character.gender}</Text>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Localização</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Origem:</Text>
            <Text style={styles.value}>{character.origin?.name || 'Desconhecida'}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Localização Atual:</Text>
            <Text style={styles.value}>{character.location?.name || 'Desconhecida'}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#24282f',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#24282f',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#ffffff',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#24282f',
  },
  errorText: {
    fontSize: 18,
    color: '#ffffff',
  },
  imageContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: '#00b4d8',
  },
  detailsContainer: {
    padding: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 16,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  status: {
    fontSize: 18,
    color: '#ffffff',
    fontWeight: '600',
  },
  infoSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00b4d8',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#3c3e44',
  },
  label: {
    fontSize: 16,
    color: '#9e9e9e',
    fontWeight: '500',
  },
  value: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '400',
    flex: 1,
    textAlign: 'right',
  },
});

export default CharacterDetailScreen;