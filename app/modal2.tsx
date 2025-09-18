import { Link, router } from 'expo-router';
import { Button, StyleSheet } from 'react-native';
import { Image } from 'expo-image';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ModalScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">ABSOLUTE CINEMA</ThemedText>
      <Image 
        source={require('@/assets/images/b32375eaa05921ffe04f89b8a570ea7e.jpg')}
        style={styles.image}
      />
      
      <Button
        title="Go Back!"
        onPress={() => router.dismissAll() }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 10
  },
  link: {
    marginTop: 0,
    paddingVertical: 15
    //backgroundColor: 'red',
  },
  image: {
    width: '100%', 
    height: 250, 
    marginBottom: 0
  }
});
