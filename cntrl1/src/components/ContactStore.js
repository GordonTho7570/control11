import { create } from 'zustand';

const useContactStore = create((set) => ({
  contacts: [],
  
  addContact: (name, phone) => 
    set((state) => ({
      contacts: [{ id: Date.now(), name, phone }, ...state.contacts]
    })),

  removeContact: (id) => 
    set((state) => ({
      contacts: state.contacts.filter((c) => c.id !== id)
    })),
}));

export default useContactStore;