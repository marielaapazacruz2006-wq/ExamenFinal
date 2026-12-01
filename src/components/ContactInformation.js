
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ContactInformation() {

  const information = [
    {
      id: 'address',
      icon: 'location-sharp',
      text: 'Connaught Place, Delhi, 110001',
    },
    {
      id: 'hours',
      icon: 'time',
      text: '08:00 to 22:00, All days of week',
    },
    {
      id: 'phone',
      icon: 'call',
      text: '1800-420-8400',
    },
  ];

  return (
    <View style={styles.container}>

      {information.map((item) => (
        <View key={item.id} style={styles.row}>

          <View style={styles.iconContainer}>
            <Ionicons
              name={item.icon}
              size={25}
              color="#F07824"
            />
          </View>

          <Text style={styles.text}>
            {item.text}
          </Text>

        </View>
      ))}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 15,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 23,
  },

  iconContainer: {
    width: 45,
  },

  text: {
    flex: 1,
    fontSize: 17,
    color: '#171717',
    fontWeight: '500',
  },
});
