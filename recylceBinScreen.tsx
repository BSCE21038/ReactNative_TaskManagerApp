import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  Alert,
  RefreshControl,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './style';

const RecycleBinScreen = () => {
  const [recycleBin, setRecycleBin] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadRecycleBin = async () => {
    // *************load deleted tasks from AsyncStorage*************
    const storedRecycleBin = await AsyncStorage.getItem('recycleBin');
    setRecycleBin(storedRecycleBin ? JSON.parse(storedRecycleBin) : []);
  };

  useEffect(() => {
    loadRecycleBin();
  }, []);

  // *************pull-to-refresh function*************
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadRecycleBin();
    setRefreshing(false);
  }, []);

  // *************Restore task*************
  const restoreTask = async task => {
    const updatedRecycleBin = recycleBin.filter(t => t.id !== task.id);
    setRecycleBin(updatedRecycleBin);
    await AsyncStorage.setItem('recycleBin', JSON.stringify(updatedRecycleBin));

    const storedTasks = await AsyncStorage.getItem('tasks');
    const tasks = storedTasks ? JSON.parse(storedTasks) : [];
    tasks.push(task);
    await AsyncStorage.setItem('tasks', JSON.stringify(tasks));
  };

  // *************Delete task*************
  const deleteTaskPermanently = async id => {
    Alert.alert('Delete Permanently', 'Are you sure. Proceed?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Delete',
        onPress: async () => {
          const updatedRecycleBin = recycleBin.filter(task => task.id !== id);
          setRecycleBin(updatedRecycleBin);
          await AsyncStorage.setItem(
            'recycleBin',
            JSON.stringify(updatedRecycleBin),
          );
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recycle Bin</Text>
      {recycleBin.length === 0 ? (
        <Text style={{textAlign: 'center', marginTop: 20}}>
          No deleted tasks
        </Text>
      ) : (
        <FlatList
          data={recycleBin}
          keyExtractor={item => item.id}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          renderItem={({item}) => (
            <View style={styles.taskRow}>
              <Text style={styles.taskTitle}>{item.title}</Text>
              <View style={styles.recycleBinButtons}>
                <Pressable
                  style={styles.restoreButton}
                  onPress={() => restoreTask(item)}>
                  <Text style={styles.buttonText}>Restore</Text>
                </Pressable>
                <Pressable
                  style={styles.deleteButton}
                  onPress={() => deleteTaskPermanently(item.id)}>
                  <Text style={styles.buttonText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default RecycleBinScreen;
