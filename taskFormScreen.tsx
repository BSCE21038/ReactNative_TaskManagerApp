import React, {useState, useEffect, useCallback} from 'react';
import {View, Text, TextInput, Pressable, Alert} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNPickerSelect from 'react-native-picker-select';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import styles from './style';

const defaultStatus = ['Todo', 'In Progress', 'Complete', 'Archived'];

const TaskFormScreen = ({route}) => {
  const {mode, task, setTasks} = route.params;
  const navigation = useNavigation();
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [status, setStatus] = useState(task?.status || 'Todo');
  const [priority, setPriority] = useState(task?.priority || 'Medium');
  const [statuses, setStatuses] = useState(defaultStatus);

  const fetchStatuses = async () => {
    // fetch status from AsyncStorage
    const storedStatuses = await AsyncStorage.getItem('statuses');
    const customStatuses = storedStatuses
      ? JSON.parse(storedStatuses).map(s => s.name)
      : [];
    setStatuses([...defaultStatus, ...customStatuses]);
  };

  useFocusEffect(
    // *************Load statuswhen the screen is opened*************
    useCallback(() => {
      fetchStatuses();
    }, []),
  );

  const handleSave = async () => {
    // Save task
    if (!title.trim()) {
      Alert.alert('Error', 'Title is required!');
      return;
    }
    const newTask = {
      id: mode === 'add' ? Math.random().toString() : task.id,
      title,
      description,
      status,
      priority,
      createdAt: task?.createdAt || new Date().toISOString(),
    };
    const storedTasks = await AsyncStorage.getItem('tasks');
    let updatedTasks = storedTasks ? JSON.parse(storedTasks) : [];
    if (mode === 'add') {
      updatedTasks.push(newTask);
    } else {
      updatedTasks = updatedTasks.map(t => (t.id === task.id ? newTask : t));
    }
    await AsyncStorage.setItem('tasks', JSON.stringify(updatedTasks));
    setTasks(updatedTasks);
    navigation.navigate('Tasks');
  };

  return (
    <View style={styles.container}>
      <Text>Title:</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />
      <Text>Description:</Text>
      <TextInput
        style={styles.input}
        value={description}
        onChangeText={setDescription}
      />
      <Text>Status:</Text>
      <View style={styles.pickerContainer}>
        <RNPickerSelect
          onValueChange={setStatus}
          items={statuses.map(status => ({label: status, value: status}))}
          value={status}
          placeholder={{label: 'Select Status...', value: null}}
          style={{inputIOS: styles.picker, inputAndroid: styles.picker}}
        />
      </View>
      <Text>Priority:</Text>
      <View style={styles.pickerContainer}>
        <RNPickerSelect
          onValueChange={setPriority}
          items={[
            {label: 'High', value: 'High'},
            {label: 'Medium', value: 'Medium'},
            {label: 'Low', value: 'Low'},
          ]}
          value={priority}
          placeholder={{label: 'Select Priority...', value: null}}
          style={{inputIOS: styles.picker, inputAndroid: styles.picker}}
        />
      </View>
      <Pressable style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>

      <Pressable
        style={styles.cancelButton}
        onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Cancel</Text>
      </Pressable>
    </View>
  );
};
export default TaskFormScreen;
