
import React from 'react';

import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import Svg, {
  Path,
  Rect,
  Circle,
  Ellipse,
} from 'react-native-svg';

import ContactInformation from '../components/ContactInformation';
import SocialMedia from '../components/SocialMedia';

// Ilustración de atención al cliente
function SupportIllustration() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 360 270">

      <Path
        d="M30 140 C30 50 100 20 160 65 C210 5 320 45 330 145 C340 220 250 250 150 240 C60 240 20 210 30 140"
        fill="#DDEBFF"
      />

      {/* Escritorio */}
      <Rect x="40" y="220" width="280" height="16" fill="#788BB2" />

      {/* Cuerpo */}
      <Path
        d="M110 220 Q105 145 145 130 Q190 110 220 145 L235 220 Z"
        fill="#263F7A"
      />

      {/* Camisa */}
      <Path
        d="M150 132 L170 160 L190 132 L205 220 H135 Z"
        fill="#FFFFFF"
      />

      {/* Rostro */}
      <Ellipse cx="170" cy="105" rx="28" ry="35" fill="#E8A084" />

      {/* Cabello */}
      <Path
        d="M142 100 Q130 55 170 65 Q210 55 198 100 Q180 80 155 90 Z"
        fill="#192F65"
      />

      {/* Ojos */}
      <Circle cx="160" cy="105" r="2.5" fill="#26345A" />
      <Circle cx="180" cy="105" r="2.5" fill="#26345A" />

      {/* Auriculares */}
      <Path
        d="M140 100 Q130 55 170 65 Q205 60 200 100"
        stroke="#192F65"
        strokeWidth="7"
        fill="none"
      />

      <Circle cx="140" cy="105" r="7" fill="#FFFFFF" stroke="#AABBD5" strokeWidth="3" />
      <Circle cx="200" cy="105" r="7" fill="#FFFFFF" stroke="#AABBD5" strokeWidth="3" />

      {/* Laptop */}
      <Path
        d="M230 175 L315 175 L300 220 H215 Z"
        fill="#F8FAFD"
        stroke="#B9C9DE"
        strokeWidth="3"
      />

      <Path d="M210 220 H305 L320 228 H200 Z" fill="#A8B8D0" />

      {/* Burbuja de chat */}
      <Rect x="225" y="35" width="105" height="65" rx="12" fill="#55A2EC" />
      <Path d="M250 100 L240 120 L270 100" fill="#55A2EC" />

      <Path
        d="M245 55 H310 M245 68 H305 M245 81 H290"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Mensaje pequeño */}
      <Rect x="35" y="95" width="75" height="40" rx="8" fill="#FFFFFF" />
      <Circle cx="55" cy="115" r="3" fill="#263F7A" />
      <Circle cx="72" cy="115" r="3" fill="#263F7A" />
      <Circle cx="89" cy="115" r="3" fill="#263F7A" />

    </Svg>
  );
}

export default function ContactScreen() {
  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* ENCABEZADO */}
        <View style={styles.header}>

          <View style={styles.backButton}>
            <Ionicons
              name="chevron-back"
              size={25}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.title}>
            Contact Us
          </Text>

          <View style={{ width: 38 }} />

        </View>

        {/* ILUSTRACIÓN */}
        <View style={styles.illustration}>
          <SupportIllustration />
        </View>

        {/* PRIMER COMPONENTE */}
        <ContactInformation />

        {/* SEGUNDO COMPONENTE */}
        <SocialMedia />

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 25,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  backButton: {
    width: 38,
    height: 38,
    backgroundColor: '#A65BE7',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 3,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#111111',
  },

  illustration: {
    width: '100%',
    height: 280,
    marginTop: 35,
    marginBottom: 20,
  },

});
