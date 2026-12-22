import { Text, View } from 'react-native';

import { init } from './lib';

const message = init();

export default function App() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>{message}</Text>
    </View>
  );
}
