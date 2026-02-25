import useContactStore from './ContactStore';

const Contact = ({ contact }) => {
  const removeContact = useContactStore((state) => state.removeContact);

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      padding: '8px', 
      borderBottom: '1px solid #eee' 
    }}>
      <span><strong>{contact.name}</strong>: {contact.phone}</span>
      <button onClick={() => removeContact(contact.id)}>Удалить</button>
    </div>
  );
};

export default Contact;