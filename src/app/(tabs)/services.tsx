import { Link } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { CarteService } from '../../components/CarteService';
import { services } from '../../data/services';

export default function ListeServices() {
  return (
    <View style={styles.page}> 
      <Text style={styles.titre}>
        Les services du campus
      </Text>
       <Link href="/services/inconnu" asChild>
  <Text style={{ color: 'blue', marginBottom: 15 }}>
    Tester un service inconnu
  </Text>
</Link>

      <FlatList
        data={services}
        keyExtractor={(service) => service.id}
        renderItem={({ item }) => (
          <CarteService service={item} />
        )}
        contentContainerStyle={styles.liste}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  titre: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#00235C',
    marginBottom: 14,
  },
  liste: {
    paddingBottom: 22,
  },
});
