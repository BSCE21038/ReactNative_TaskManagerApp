import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Ionicons';

import TaskListScreen from './taskListScreen';
import TaskDetailsScreen from './taskDetailsScreen';
import TaskFormScreen from './taskFormScreen';
import SettingsScreen from './settingsScreen';
import RecycleBinScreen from './recylceBinScreen';
import styles from './style';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TaskStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="TaskList"
      component={TaskListScreen}
      options={{title: 'Tasks'}}
    />
    <Stack.Screen
      name="TaskDetails"
      component={TaskDetailsScreen}
      options={{title: 'Task Details'}}
    />
    <Stack.Screen
      name="TaskForm"
      component={TaskFormScreen}
      options={{title: 'Manage Task'}}
    />
  </Stack.Navigator>
);

const App = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({route}) => ({
          tabBarIcon: ({color, size, focused}) => {
            let iconName;
            if (route.name === 'Tasks') iconName = 'list';
            else if (route.name === 'Add Task') iconName = 'add-circle';
            else if (route.name === 'Settings') iconName = 'settings';
            else if (route.name === 'Recycle Bin') iconName = 'trash';

            return (
              <Icon
                name={iconName}
                size={size}
                style={focused ? styles.tabIconActive : styles.tabIcon}
              />
            );
          },
          tabBarActiveTintColor: styles.tabIconActive.color,
          tabBarInactiveTintColor: styles.tabIcon.color,
          tabBarStyle: styles.tabBar,
        })}>
        <Tab.Screen
          name="Tasks"
          component={TaskStack}
          options={{headerShown: false}}
        />
        <Tab.Screen
          name="Add Task"
          component={TaskFormScreen}
          initialParams={{mode: 'add'}}
        />
        <Tab.Screen name="Recycle Bin" component={RecycleBinScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;
