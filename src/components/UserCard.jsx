import { View, Text } from 'react-native';

export default function UserCard({ name, email, city }) {
  return (
    <View style={{ padding: 12, borderRadius: 16, borderWidth: 1, marginBottom: 10 }}>
      <Text style={{ fontWeight: '700', fontSize: 16 }}>{name}</Text>
      <Text>{email}</Text>
      <Text style={{ opacity: 0.8 }}>Cidade: {city}</Text>
    </View>
  );
}