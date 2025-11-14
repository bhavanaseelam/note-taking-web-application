import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const { authTokens, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotes();
  }, [authTokens,navigate]);

  const fetchNotes = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/notes", {
        headers: { Authorization: `Bearer ${authTokens.access_token}` }
      });
      setNotes(response.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
      if (error.response && error.response.status === 401) {
        logout();
        navigate("/login");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8000/api/notes", { title, content }, {
        headers: { Authorization: `Bearer ${authTokens.access_token}` }
      });
      setNotes([...notes, response.data]);
      setTitle("");
      setContent("");
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  const handleUpdate = async (noteId, updatedTitle, updatedContent) => {
    try {
      const response = await axios.put(`http://localhost:8000/api/notes/${noteId}`, 
        { title: updatedTitle, content: updatedContent },
        { headers: { Authorization: `Bearer ${authTokens.access_token}` } }
      );
      setNotes(notes.map(note => note.id === noteId ? response.data : note));
    } catch (error) {
      console.error("Error updating note:", error);
    }
  };

  const handleDelete = async (noteId) => {
    try {
      await axios.delete(`http://localhost:8000/api/notes/${noteId}`, {
        headers: { Authorization: `Bearer ${authTokens.access_token}` }
      });
      setNotes(notes.filter(note => note.id !== noteId));
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  return (
    <div>
      <h2>Notes</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" required></textarea>
        <button type="submit">Add Note</button>
      </form>
      <ul>
        {notes.map(note => (
          <li key={note.id}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <button onClick={() => handleUpdate(note.id, prompt("New title", note.title), prompt("New content", note.content))}>Update</button>
            <button onClick={() => handleDelete(note.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <button onClick={() => { logout(); navigate("/login"); }}>Logout</button>
    </div>
  );
};

export default Notes;