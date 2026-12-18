
import { StyleSheet, Text, View } from 'react-native';

export default function Infos() {
  return (
    <View style={styles.page}>
      <Text style={styles.titre}>
        À propos de CampusActivités
      </Text>

      <View style={styles.carte}>
        <Text style={styles.label}>
          Faculté
        </Text>
        <Text style={styles.valeur}>
          Faculté des Sciences Appliquées (FSA)
        </Text>

        <Text style={styles.label}>
          Module
        </Text>
        <Text style={styles.valeur}>
          IAIL S5
        </Text>

        <Text style={styles.label}>
          Source des données
        </Text>
        <Text style={styles.valeur}>
          Données locales uniquement
        </Text>
      </View>

      <Text style={styles.footer}>
        Application réalisée dans le cadre du TP5.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },
  titre: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#00235C',
    textAlign: 'center',
    marginBottom: 25,
  },
  carte: {
    backgroundColor: '#F2F7FD',
    padding: 20,
    borderRadius: 14,
  },
  label: {
    fontSize: 14,
    color: '#003796',
    fontWeight: 'bold',
    marginTop: 12,
  },
  valeur: {
    fontSize: 16,
    color: '#333333',
    marginTop: 5,
  },
  footer: {
    textAlign: 'center',
    color: '#777777',
    marginTop: 25,
  },
});
