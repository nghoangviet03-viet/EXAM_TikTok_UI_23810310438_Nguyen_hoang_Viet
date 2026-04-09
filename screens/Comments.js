import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const DATA = [
  {
    id: '1',
    name: 'maxjacobson',
    avatar: require('../assets/image/avt-follow.png'),
    content: 'Now that’s a skill very talented',
    time: '22h',
    likes: '8098',
  },
  {
    id: '2',
    name: 'zackjohn',
    avatar: require('../assets/image/avt-follow.png'),
    content: 'Doing this would make me so anxious',
    time: '22h',
    likes: '8098',
  },
  {
    id: '3',
    name: 'kiero_d',
    avatar: require('../assets/image/avt-follow.png'),
    content: 'Use that on air forces to save space',
    time: '22h',
    likes: '8098',
  },
];

export default function Comments() {
  const renderItem = ({ item }) => (
    <View style={styles.commentRow}>
      {/* Avatar */}
      <Image source={item.avatar} style={styles.avatar} />

      {/* Nội dung */}
      <View style={styles.content}>
        <Text style={styles.name}>
          {item.name} <Text style={styles.time}>{item.time}</Text>
        </Text>

        <Text style={styles.text}>{item.content}</Text>

        <TouchableOpacity>
          <Text style={styles.reply}>View replies (1)</Text>
        </TouchableOpacity>
      </View>

      {/* Like */}
      <View style={styles.likeBox}>
        <Ionicons name="heart-outline" size={18} color="#888" />
        <Text style={styles.likeText}>{item.likes}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
  },

  commentRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },

  content: {
    flex: 1,
  },

  name: {
    fontWeight: '600',
    color: '#333',
  },

  time: {
    color: '#999',
    fontWeight: '400',
    fontSize: 12,
  },

  text: {
    marginTop: 2,
    color: '#000',
  },

  reply: {
    marginTop: 5,
    color: '#999',
    fontSize: 12,
  },

  likeBox: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },

  likeText: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
});