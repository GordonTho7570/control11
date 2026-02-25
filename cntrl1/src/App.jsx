import { useState } from 'react';
import useContactStore from './components/ContactStore';
import Contact from './components/Contact';

function App() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  
  const { contacts, addContact } = useContactStore();

  const handleAdd = (e) => {
    e.preventDefault();
    if (name.trim() && phone.trim()) {
      addContact(name, phone);
      setName('');
      setPhone('');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Список контактов</h2>
      
      <form onSubmit={handleAdd} style={{ marginBottom: '15px' }}>
        <input 
          placeholder="Имя" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          style={{ marginRight: '5px' }}
        />
        <input 
          placeholder="Телефон" 
          value={phone} 
          onChange={(e) => setPhone(e.target.value)} 
          style={{ marginRight: '5px' }}
        />
        <button type="submit">Добавить</button>
      </form>

      <div>
        {contacts.map(item => (
          <Contact key={item.id} contact={item} />
        ))}
      </div>
    </div>
  );
}

export default App;