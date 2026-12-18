
import { useLocalSearchParams } from 'expo-router';
import {
    FlatList,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { CarteActivite } from '../../components/CarteActivite';
import { activites } from '../../data/activites';

export default function ListeActivites() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  let listeFiltre = [...activites];

  if (categorie) {
    listeFiltre = listeFiltre.filter(
      (a) => a.categorie === categorie
    );
  }

  if (disponibles === '1') {
    listeFiltre = listeFiltre.filter(
      (a) => a.placesRestantes > 0
    );
  }

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>
        Programme des activités
      </Text>

      <Text style={styles.info}>
        {listeFiltre.length} activité(s) trouvée(s)
      </Text>

      {listeFiltre.length === 0 ? (
        <Text style={styles.vide}>
          Aucune activité trouvée.
        </Text>
      ) : (
        <FlatList
          data={listeFiltre}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CarteActivite activite={item} />
          )}
          contentContainerStyle={styles.liste}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  titre: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#00235C',
    marginBottom: 8,
  },
  info: {
    color: '#4C5360',
    marginBottom: 15,
  },
  vide: {
    textAlign: 'center',
    marginTop: 30,
    color: '#D32F2F',
    fontSize: 16,
  },
  liste: {
    paddingBottom: 22,
  },
});
