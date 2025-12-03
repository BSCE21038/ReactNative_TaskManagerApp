import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        backgroundColor: '#ffe4e1'
    },
    tabBar: {
        backgroundColor: 'white',
        paddingBottom: 5,
        height: 60,
    },
    tabIcon: {
        color: '#DC143C',
    },
    tabIconActive: {
        color: '#F88379',
    },
    searchInput: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 20,
        fontSize: 16,
        backgroundColor: 'white',
        marginBottom: 10,
    },
    placeholderText: {
        color: '#888',
    },
    filterContainer: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    filterButton: {
        padding: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ccc',
        backgroundColor: 'white',
        margin: 2
    },
    filterButtonActive: {
        backgroundColor: '#FFB3BA',
        borderColor: '#FFB3BA',

    },
    filterText: {
        fontWeight: 'light'
    },
    sectionHeader: {
        backgroundColor: '#C21E56',
        padding: 10,
        borderRadius: 6,
        marginTop: 10,
    },
    sectionHeaderText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    taskItem: {
        flexDirection: 'row',
        padding: 12,
        borderBottomColor: '#ccc',
        alignItems: 'center',
        backgroundColor: 'white',
        marginBottom: 8,
    },
    statusIndicator: {
        width: 12,
        height: 12,
        borderRadius: 12,
        marginRight: 12,
    },
    taskContent: {
        flex: 1
    },
    taskTitle: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#DC143C'
    },
    taskDescription: {
        color: 'gray'
    },
    deleteButton: {
        backgroundColor: '#800000',
        padding: 8,
        borderRadius: 5,
        alignItems: 'center',
    },
    deleteText: {
        color: 'white',
        fontSize: 14
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#DE3163',
    },
    button: {
        backgroundColor: '#DE3163',
        padding: 12,
        marginTop: 10,
        alignItems: 'center',
        borderRadius: 8,
    },
    cancelButton: {
        backgroundColor: '#D22B2B',
        padding: 12,
        marginTop: 10,
        alignItems: 'center',
        borderRadius: 8,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold'
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: 'white',
        marginBottom: 12,
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        marginBottom: 12,
        backgroundColor: 'white',
        paddingHorizontal: 10,
        height: 50,
        justifyContent: 'center',
    },
    picker: {
        fontSize: 16,
        color: 'black',
        height: '100%',
        justifyContent: 'center'
    },
    taskRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    recycleBinButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
        gap: 10,
    },
    restoreButton: {
        backgroundColor: '#28A745',
        padding: 8,
        borderRadius: 5,
    },
    statusItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 12,
        marginVertical: 6,
        borderRadius: 6,
    },
    statusText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white',
    },
});

export default styles;
