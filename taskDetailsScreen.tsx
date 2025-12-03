import React from 'react';
import {View, Text, Pressable, Alert} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styles from './style';

const TaskDetailsScreen = ({route}) => {
  const {task, setTasks} = route.params;
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task.title}</Text>
      <Text>Description: {task.description}</Text>
      <Text>Status: {task.status}</Text>
      <Text>Priority: {task.priority}</Text>
      <Text>Created At: {new Date(task.createdAt).toLocaleString()}</Text>

      <Pressable
        style={styles.button}
        onPress={() =>
          navigation.navigate('TaskForm', {mode: 'edit', task, setTasks})
        }>
        <Text style={styles.buttonText}>Edit Task!</Text>
      </Pressable>
    </View>
  );
};

export default TaskDetailsScreen;
