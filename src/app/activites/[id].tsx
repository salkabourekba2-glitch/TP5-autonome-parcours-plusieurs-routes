
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { activites } from '../../data/activites';

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const activite = activites.find(
    (a) => a.id === id
  );

  if (!activite) {
    return (
      <View style={styles.page}>
        <Text style={styles.erreur}>
          Activité introuvable
        </Text>

        <Pressable
          style={styles.bouton}
          onPress={() => router.replace('/activites')}
        >
          <Text style={styles.boutonTexte}>
            Retour à la liste
          </Text>
        </Pressable>
      </View>
    );
  }

  const complet = activite.placesRestantes === 0;

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>
        {activite.titre}
      </Text>

      <Text style={styles.info}>
        Catégorie : {activite.categorie}
      </Text>

      <Text style={styles.info}>
        Lieu : {activite.lieu}
      </Text>

      <Text style={styles.description}>
        {activite.description}
      </Text>

      <View style={styles.carte}>
        <Text style={styles.detail}>
          Capacité : {activite.capacite}
        </Text>

        <Text style={styles.detail}>
          Inscrits : {activite.inscrits}
        </Text>

        <Text style={styles.detail}>
          Places restantes : {activite.placesRestantes}
        </Text>

        <Text style={complet ? styles.complet : styles.disponible}>
          {complet ? 'Complet' : 'Disponible'}
        </Text>
      </View>

      <Pressable
        style={styles.bouton}
        onPress={() => router.back()}
      >
        <Text style={styles.boutonTexte}>
          Retour
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  titre: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#00235C',
    marginBottom: 15,
  },
  info: {
    fontSize: 16,
    color: '#4C5360',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginTop: 12,
    marginBottom: 20,
    color: '#333333',
  },
  carte: {
    backgroundColor: '#F2F7FD',
    padding: 18,
    borderRadius: 12,
    marginBottom: 25,
  },
  detail: {
    fontSize: 16,
    marginBottom: 12,
    color: '#333333',
  },
  disponible: {
    color: 'green',
    fontWeight: 'bold',
  },
  complet: {
    color: 'red',
    fontWeight: 'bold',
  },
  erreur: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'red',
    marginBottom: 20,
  },
  bouton: {
    backgroundColor: '#003796',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  boutonTexte: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
