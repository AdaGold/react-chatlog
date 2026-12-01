import './App.css';
import { useState } from 'react';
import ChatLog from './components/ChatLog';
import messages from './data/messages.json';

const countLikes = (entries) => {
  let total = 0;
  for (const entry of entries) {
    if (entry.liked) {
      total += 1;
    }
  }
  return total;
};

const App = () => {
const [entryData, setEntryData] = useState(messages);

  const toggleLike = (entryId) => {
    const entries = entryData.map((entry) => {
      if (entry.id === entryId) {
        return { ...entry, liked: !entry.liked };
      } else {
        return entry;
      }
    });

    setEntryData (entries);
  };

  return (
    <div id="App">
      <header>
        <h1>Chat between Vladimir and Estragon</h1>
        <section>
          <h2 className="widget" id="heartWidget">{countLikes(entryData)} ❤️s</h2>
        </section>
      </header>
      <main>
        <ChatLog entries={entryData} onLikeToggle={toggleLike} />
      </main>
    </div>
  );
};

export default App;
