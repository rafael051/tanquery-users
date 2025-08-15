import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaView, View, Text, ActivityIndicator, FlatList, Button, RefreshControl } from 'react-native';
import { useMemo, useState, useCallback } from 'react';
import { useUsers } from './src/hooks/useUsers';
import UserCard from './src/components/UserCard';

export default function App() {
  const queryClient = useMemo(() => new QueryClient(), []);
  return (
    <QueryClientProvider client={queryClient}>
      <UsersScreen />
    </QueryClientProvider>
  );
}

function UsersScreen() {
  const { data, isLoading, isError, refetch, isRefetching } = useUsers();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  if (isLoading) return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator size="large" />
      <Text style={{ marginTop: 12 }}>Carregando usuários...</Text>
    </SafeAreaView>
  );

  if (isError) return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: '700', marginBottom: 8 }}>Erro ao carregar usuários</Text>
      <Button title="Tentar novamente" onPress={() => refetch()} />
    </SafeAreaView>
  );

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <View style={{ marginBottom: 10 }}>
        <Button title={isRefetching ? 'Atualizando...' : 'Atualizar lista'} onPress={() => refetch()} disabled={isRefetching} />
      </View>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({ item }) => (
          <UserCard name={item.name} email={item.email} city={item.address?.city ?? '-'} />
        )}
        ListEmptyComponent={<Text>Nenhum usuário encontrado.</Text>}
      />
    </SafeAreaView>
  );
}