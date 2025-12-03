import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  SectionList,
  Pressable,
  TextInput,
  Alert,
  RefreshControl,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import styles from './style';

const defaultStatus = ['Todo', 'In Progress', 'Complete', 'Archived'];
const priorities = ['All', 'High', 'Medium', 'Low'];
const TaskListScreen = () => {
  const navigation = useNavigation();
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [collapsedSections, setCollapsedSections] = useState({});
  const [statuses, setStatuses] = useState(defaultStatus);
  const [refreshing, setRefreshing] = useState(false);

  const fetchTasksAndStatus = async () => {
    // *************Fetch tasks and status from AsyncStorage*************
    const storedTasks = await AsyncStorage.getItem('tasks');
    const parsedTasks = storedTasks ? JSON.parse(storedTasks) : [];
    setTasks(parsedTasks);
    setFilteredTasks(parsedTasks);
    // *************load custom status*************
    const storedStatus = await AsyncStorage.getItem('statuses');
    const customStatuses = storedStatus
      ? JSON.parse(storedStatus).map(s => s.name)
      : [];
    setStatuses([...defaultStatus, ...customStatuses]);
  };

  // *************load tasks & status*************
  useFocusEffect(
    useCallback(() => {
      fetchTasksAndStatus();
    }, []),
  );

  // *************pull-to-refresh function*************
  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTasksAndStatus();
    setRefreshing(false);
  };

  // *************move to Recycle Bin*************
  const handleDelete = async id => {
    Alert.alert('Move to Recycle Bin', 'Are you sure?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'OK',
        onPress: async () => {
          const taskToDelete = tasks.find(task => task.id === id);
          const updatedTasks = tasks.filter(task => task.id !== id);
          setTasks(updatedTasks); // save updated task list
          await AsyncStorage.setItem('tasks', JSON.stringify(updatedTasks));
          const storedRecycleBin = await AsyncStorage.getItem('recycleBin'); // move task to recycle bin
          const recycleBin = storedRecycleBin
            ? JSON.parse(storedRecycleBin)
            : [];
          recycleBin.push(taskToDelete);
          await AsyncStorage.setItem('recycleBin', JSON.stringify(recycleBin));
        },
      },
    ]);
  };

  // *************toggle for the section collapse*************
  const toggleSection = status => {
    setCollapsedSections(prev => ({...prev, [status]: !prev[status]}));
  };

  // *************filter tasks based on search & priority*************
  useEffect(() => {
    let filtered = tasks.filter(task =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    if (priorityFilter !== 'All') {
      filtered = filtered.filter(task => task.priority === priorityFilter);
    }

    setFilteredTasks(filtered);
  }, [searchQuery, priorityFilter, tasks]);

  // *************tasks grouping by status*************
  const groupedTasks = statuses.map(status => ({
    title: status,
    data: collapsedSections[status]
      ? []
      : filteredTasks.filter(task => task.status === status),
  }));

  return (
    <View style={styles.container}>
      {/* *************Search Bar************* */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search tasks..."
        placeholderTextColor={styles.placeholderText.color}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      {/* *************Priority Filter************* */}
      <View style={styles.filterContainer}>
        {priorities.map(priority => (
          <Pressable
            key={priority}
            style={[
              styles.filterButton,
              priorityFilter === priority && styles.filterButtonActive,
            ]}
            onPress={() => setPriorityFilter(priority)}>
            <Text style={styles.filterText}>{priority}</Text>
          </Pressable>
        ))}
      </View>
      {/* *************Section List with Pull-to-Refresh************* */}
      <SectionList
        sections={groupedTasks}
        keyExtractor={item => item.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderSectionHeader={({section: {title}}) => (
          <Pressable
            style={styles.sectionHeader}
            onPress={() => toggleSection(title)}>
            <Text style={styles.sectionHeaderText}>{title}</Text>
          </Pressable>
        )}
        renderItem={({item}) => (
          <Pressable
            style={styles.taskItem}
            onPress={() =>
              navigation.navigate('TaskDetails', {task: item, setTasks})
            }>
            <View
              style={[
                styles.statusIndicator,
                {backgroundColor: getStatusColor(item.status)},
              ]}
            />
            <View style={styles.taskContent}>
              <Text style={styles.taskTitle}>
                {item.title} ({item.priority})
              </Text>
              <Text style={styles.taskDescription}>{item.status}</Text>
            </View>
            <Pressable
              style={styles.deleteButton}
              onPress={() => handleDelete(item.id)}>
              <Text style={styles.deleteText}>X</Text>
            </Pressable>
          </Pressable>
        )}
      />
    </View>
  );
};

// *************function to get status color*************
const getStatusColor = status => {
  switch (status) {
    case 'Todo':
      return '#FF0000';
    case 'In Progress':
      return '#FFFFBA';
    case 'Complete':
      return 'BAFFC9';
    case 'Archived':
      return 'gray';
    default:
      return '#BAE1FF';
  }
};

export default TaskListScreen;
