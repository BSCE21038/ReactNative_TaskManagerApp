import React, {useState, useEffect} from 'react';
import {View, Text, TextInput, Pressable, FlatList, Alert} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './style';

const SettingsScreen = () => {
  const [statuses, setStatuses] = useState([]);
  const [newStatus, setNewStatus] = useState('');
  const [color, setColor] = useState('#000000'); // Default color

  useEffect(() => {
    // *************load existing status*************
    const loadStatuses = async () => {
      const storedStatuses = await AsyncStorage.getItem('statuses');
      if (storedStatuses) {
        setStatuses(JSON.parse(storedStatuses));
      }
    };
    loadStatuses();
  }, []);

  const addStatus = async () => {
    // *************Save new status*************
    if (!newStatus.trim()) {
      Alert.alert('Error', 'Status name is required!');
      return;
    }
    const updatedStatus = [...statuses, {name: newStatus, color}];
    setStatuses(updatedStatus);
    await AsyncStorage.setItem('statuses', JSON.stringify(updatedStatus));
    setNewStatus('');
    setColor('#000000'); // Reset color picker
  };

  const deleteStatus = async statusName => {
    // *************Delete status*************
    const updatedStatuses = statuses.filter(
      status => status.name !== statusName,
    );
    setStatuses(updatedStatuses);
    await AsyncStorage.setItem('statuses', JSON.stringify(updatedStatuses));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Custom Status</Text>

      {/* *********Input for new status********* */}
      <TextInput
        style={styles.input}
        placeholder="Enter status name"
        placeholderTextColor={styles.placeholderText.color}
        value={newStatus}
        onChangeText={setNewStatus}
      />

      {/* *********Color Picker********* */}
      <Text>Choose Color:</Text>
      <TextInput
        style={[styles.input, {backgroundColor: color}]}
        placeholder="Enter color (e.g., #FF5733)"
        placeholderTextColor={styles.placeholderText.color}
        value={color}
        onChangeText={setColor}
      />
      <Pressable style={styles.button} onPress={addStatus}>
        <Text style={styles.buttonText}>Add Status</Text>
      </Pressable>

      {/* *************Display existing statuses************* */}
      <FlatList
        data={statuses}
        keyExtractor={item => item.name}
        renderItem={({item}) => (
          <View style={[styles.statusItem, {backgroundColor: item.color}]}>
            <Text style={styles.statusText}>{item.name}</Text>
            <Pressable
              onPress={() => deleteStatus(item.name)}
              style={styles.deleteButton}>
              <Text style={styles.deleteText}>X</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
};

export default SettingsScreen;
