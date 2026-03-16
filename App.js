import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  SafeAreaView,
} from 'react-native';

export default function App() {
  // Estado para armazenar as tarefas
  const [tarefas, setTarefas] = useState([]);
  // Estado para armazenar o texto do input
  const [textoTarefa, setTextoTarefa] = useState('');

  // ✅ FUNCIONALIDADE EXTRA 1: Impedir tarefa vazia com alerta
  const adicionarTarefa = () => {
    if (textoTarefa.trim() === '') {
      Alert.alert('⚠️ Atenção', 'Por favor, digite uma tarefa!');
      return;
    }

    const novaTarefa = {
      id: Date.now().toString(),
      texto: textoTarefa,
      concluida: false,
    };

    setTarefas([...tarefas, novaTarefa]);
    setTextoTarefa('');
  };

  // ✅ FUNCIONALIDADE EXTRA 2: Marcar tarefa como concluída
  const alternarConclusao = (id) => {
    const tarefasAtualizadas = tarefas.map((tarefa) =>
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    );
    setTarefas(tarefasAtualizadas);
  };

  // Função para remover tarefa
  const removerTarefa = (id) => {
    const tarefasFiltradas = tarefas.filter((tarefa) => tarefa.id !== id);
    setTarefas(tarefasFiltradas);
  };

  // ✅ FUNCIONALIDADE EXTRA 3: Contador de tarefas
  const tarefasPendentes = tarefas.filter((t) => !t.concluida).length;
  const tarefasConcluidas = tarefas.filter((t) => t.concluida).length;

  // Renderizar cada item da lista
  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <TouchableOpacity
        style={[
          styles.itemContent,
          item.concluida && styles.itemConcluido, // ✅ Fundo diferente quando concluída
        ]}
        onPress={() => alternarConclusao(item.id)}
      >
        <Text
          style={[
            styles.itemTexto,
            item.concluida && styles.itemTextoConcluido, // ✅ Texto riscado e cinza
          ]}
        >
          {item.texto}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoRemover}
        onPress={() => removerTarefa(item.id)}
      >
        <Text style={styles.textoBotaoRemover}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>📝 Minha Lista de Tarefas</Text>
        
        {/* ✅ CONTADOR DE TAREFAS */}
        <View style={styles.contadorContainer}>
          <Text style={styles.contadorTexto}>
            📌 Pendentes: {tarefasPendentes} | ✅ Concluídas: {tarefasConcluidas}
          </Text>
        </View>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma nova tarefa..."
          placeholderTextColor="#999"
          value={textoTarefa}
          onChangeText={setTextoTarefa}
          onSubmitEditing={adicionarTarefa}
        />
        <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarTarefa}>
          <Text style={styles.textoBotaoAdicionar}>➕ Adicionar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listaContainer}
        ListEmptyComponent={
          <Text style={styles.textoVazio}>
            📭 Nenhuma tarefa cadastrada ainda!
          </Text>
        }
      />
    </SafeAreaView>
  );
}

// 🎨 Estilização com StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  cabecalho: {
    alignItems: 'center',
    marginBottom: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  contadorContainer: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contadorTexto: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  botaoAdicionar: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: 'center',
  },
  textoBotaoAdicionar: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listaContainer: {
    paddingBottom: 20,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemContent: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
  },
  // ✅ TAREFA CONCLUÍDA: Fundo verde claro
  itemConcluido: {
    backgroundColor: '#e8f5e9',
  },
  itemTexto: {
    fontSize: 16,
    color: '#333',
  },
  // ✅ TAREFA CONCLUÍDA: Texto riscado e cor cinza
  itemTextoConcluido: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  botaoRemover: {
    padding: 10,
  },
  textoBotaoRemover: {
    fontSize: 20,
  },
  textoVazio: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
    marginTop: 50,
  },
});