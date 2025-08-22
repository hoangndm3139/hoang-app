import React from 'react';
import {
  Keyboard,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Colors from '../../constants/Colors';

type SearchProps = {
  openFilter: any;
  onChangeText: any;
  search: string;
  onSubmitEditing: any;
};

function Search({
  openFilter,
  onChangeText,
  search,
  onSubmitEditing,
}: SearchProps) {
  const handleClearText = () => {
    onChangeText('');
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <View style={{position: 'relative', flex: 1}}>
        <TextInput
          style={{
            height: 40,
            borderColor: Colors.ghostWhite,
            borderWidth: 1,
            borderRadius: 6,
            paddingHorizontal: 10,
            fontSize: 16,
            color: Colors.black,
          }}
          value={search}
          keyboardType="default"
          returnKeyType="search"
          onSubmitEditing={onSubmitEditing}
          placeholder="Search courses"
          placeholderTextColor="#BABABA"
          onChangeText={onChangeText}
        />
        {search.length > 0 && (
          <TouchableOpacity
            onPress={handleClearText}
            style={styles.clearButton}>
            <Ionicons name="close-circle" size={20} color={Colors.ghostWhite} />
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity
        style={{
          height: 40,
          width: 40,
          borderColor: Colors.ghostWhite,
          borderWidth: 1,
          borderRadius: 6,
          alignItems: 'center',
          justifyContent: 'center',
        }}
        onPress={openFilter}>
        <Ionicons name={'options-outline'} size={26} color={Colors.gray} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },

  clearButton: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: [{translateY: -10}],
  },
});

export default Search;
