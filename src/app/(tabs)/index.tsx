
import { Link } from 'expo-router';
import {
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { activites } from '../../data/activites';

export default function Accueil() {
  const totalActivites = activites.length;

  const activitesCompletes = activites.filter(
    (a) => a.placesRestantes === 0
  ).length;

  const activitesDisponibles = activites.filter(
    (a) => a.placesRestantes > 0
  ).length;

  const totalPlaces = activites.reduce(
    (total, a) => total + a.placesRestantes,
    0
  );

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>CampusActivités</Text>

      <Text style={styles.sousTitre}>
        Bienvenue au programme des activités de la FSA.
      </Text>

      <View style={styles.statistique}>
        <Text style={styles.nombre}>{totalActivites}</Text>
        <Text style={styles.label}>Activités au total</Text>
      </View>

      <View style={styles.statistique}>
        <Text style={styles.nombre}>{activitesCompletes}</Text>
        <Text style={styles.label}>Activités complètes</Text>
      </View>

      <View style={styles.statistique}>
        <Text style={styles.nombre}>{activitesDisponibles}</Text>
        <Text style={styles.label}>Activités disponibles</Text>
      </View>

      <View style={styles.statistique}>
        <Text style={styles.nombre}>{totalPlaces}</Text>
        <Text style={styles.label}>Places restantes</Text>
      </View>

      <Link href="/activites" asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonTexte}>
            Toutes les activités
          </Text>
        </Pressable>
      </Link>

      <Link
        href={{
          pathname: '/activites',
          params: {
            categorie: 'atelier',
            disponibles: '1',
          },
        }}
        asChild
      >
        <Pressable style={styles.boutonSecondaire}>
          <Text style={styles.boutonTexteSecondaire}>
            Ateliers disponibles
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },
  titre: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#00235C',
    textAlign: 'center',
    marginBottom: 8,
  },
  sousTitre: {
    fontSize: 15,
    color: '#4C5360',
    textAlign: 'center',
    marginBottom: 22,
  },
  statistique: {
    backgroundColor: '#F2F7FD',
    padding: 12,
    marginBottom: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  nombre: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#003796',
  },
  label: {
    fontSize: 14,
    color: '#4C5360',
  },
  bouton: {
    backgroundColor: '#003796',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  boutonTexte: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  boutonSecondaire: {
    borderWidth: 1,
    borderColor: '#003796',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  boutonTexteSecondaire: {
    color: '#003796',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
