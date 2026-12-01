
import React from 'react';

import {
  View,
  Pressable,
  Linking,
  StyleSheet,
} from 'react-native';

import { FontAwesome5 } from '@expo/vector-icons';

export default function SocialMedia() {

  const socialNetworks = [
    {
      id: 'twitter',
      name: 'twitter',
      url: 'https://twitter.com/',
      color: '#27A9D2',
    },
    {
      id: 'facebook',
      name: 'facebook-f',
      url: 'https://facebook.com/',
      color: '#294D91',
    },
    {
      id: 'instagram',
      name: 'instagram',
      url: 'https://instagram.com/',
      color: '#D94C83',
    },
  ];

  const openSocial = async (url) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.log('No se pudo abrir el enlace');
    }
  };

  return (
    <View style={styles.container}>

      {socialNetworks.map((social) => (
        <Pressable
          key={social.id}
          onPress={() => openSocial(social.url)}
          style={[
            styles.button,
            { backgroundColor: social.color },
          ]}
        >

          <FontAwesome5
            name={social.name}
            size={23}
            color="#FFFFFF"
          />

        </Pressable>
      ))}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 35,
    marginTop: 25,
  },

  button: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

});
