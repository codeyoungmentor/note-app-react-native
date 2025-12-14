import React from "react";
import { TouchableOpacity } from "react-native";
import { View, StyleSheet, SafeAreaView, Text, Button } from "react-native";
import { useState } from "react";
import { TextInput } from "react-native-web";

export default function App() {
  const [notes, setNotes] = useState([
    {
      id: "ranodm",
      title: "example note 1",
      note: "this is the note",
    },
    {
      id: "ranodm2",
      title: "example note 2",
      note: "this is the note example 2",
    },
  ]);

  const [newTitle, setNewTitle] = useState("");

  const createNote = () => {
    let newNote = {
      id: new Date().getUTCSeconds(),
      title: newTitle,
      note: "Default note wil be implamtned",
    };
    setNotes([...notes, newNote]);
    setNewTitle("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <TextInput value={newTitle} onChangeText={setNewTitle}></TextInput>
        <Button onPress={createNote} title="Create" />
      </View>
      <View style={styles.notesContainer}>
        {notes.map((note) => {
          return (
            <TouchableOpacity key={note.id} style={styles.note}>
              <Text style={styles.title}>{note.title}</Text>
              <Text style={styles.noteText}>{note.note}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  notesContainer: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
  },
  note: {
    borderStyle: "solid",
    borderWidth: 2,
    width: 200,
    margin: 5,
    padding: 5,
    borderRadius: 5,
  },
  title: {
    fontSize: 24,
  },
  noteText: {
    opacity: 0.6,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#ecf0f1",
    padding: 8,
  },
  paragraph: {
    margin: 8,
    fontSize: 16,
    textAlign: "center",
  },
  h1: {
    margin: 28,
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
  },
  h2: {
    margin: 16,
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
});
