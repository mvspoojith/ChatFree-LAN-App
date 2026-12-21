import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';

// Connect to the backend server on port 5000 (uses current host for LAN support)
const SERVER_URL =
  process.env.REACT_APP_SERVER_URL ||
  `http://${window.location.hostname}:5000`;
const socket = io.connect(SERVER_URL);

function App() {
  const [username, setUsername] = useState('');
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Set up a listener for incoming messages from the network
  useEffect(() => {
    socket.on('receive_message', (data) => {
      setChatHistory((list) => [...list, data]);
    });

    // Cleanup the connection when the component unmounts
    return () => socket.off('receive_message');
  }, []);

  const joinChat = () => {
    if (username.trim() !== '') {
      setIsLoggedIn(true);
    }
  };

  const sendMessage = async () => {
    if (message.trim() !== '') {
      const messageData = {
        author: username,
        text: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      // Push the message to the backend server over the network
      await socket.emit('send_message', messageData);
      
      // Add it to our own screen right away
      setChatHistory((list) => [...list, messageData]);
      setMessage('');
    }
  };

  return (
    <div className="App" style={{ fontFamily: 'sans-serif', padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>🌐 LAN ChatFree Room</h2>
      
      {!isLoggedIn ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '50px' }}>
          <input
            type="text"
            placeholder="Enter your nickname..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ padding: '12px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
          />
          <button onClick={joinChat} style={{ padding: '12px', fontSize: '16px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
            Join Chat
          </button>
        </div>
      ) : (
        <div>
          <h4 style={{ margin: '10px 0' }}>Logged in as: <span style={{ color: '#007bff' }}>{username}</span></h4>
          <div style={{ border: '1px solid #ccc', borderRadius: '5px', height: '350px', overflowY: 'scroll', padding: '10px', background: '#f9f9f9', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {chatHistory.map((msg, index) => (
              <div key={index} style={{ alignSelf: msg.author === username ? 'flex-end' : 'flex-start', background: msg.author === username ? '#d1e7dd' : '#e2e3e5', padding: '8px 12px', borderRadius: '10px', maxWidth: '75%' }}>
                <b style={{ fontSize: '12px', display: 'block', color: '#555' }}>{msg.author}</b>
                <span style={{ fontSize: '15px' }}>{msg.text}</span>
                <small style={{ fontSize: '10px', display: 'block', textAlign: 'right', marginTop: '4px', color: '#888' }}>{msg.time}</small>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', marginTop: '10px', gap: '5px' }}>
            <input
              type="text"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              style={{ flex: 1, padding: '12px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px' }}
            />
            <button onClick={sendMessage} style={{ padding: '12px 20px', background: '#198754', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;