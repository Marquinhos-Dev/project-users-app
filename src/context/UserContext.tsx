import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { userService, type ICreateUser, type IUpdateUser, type User } from '../services/userService';

interface UserContextType {
  users: User[];
  loading: boolean;
  addUser: (user: ICreateUser) => Promise<void>;
  updateUser: (id: string, user: IUpdateUser) => Promise<void>; // Novo
  removeUser: (id: string) => Promise<void>; // Novo
  refreshUsers: () => Promise<void>;
}

const UserContext = createContext<UserContextType>({} as UserContextType);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await userService.getUsers();
      setUsers(data);
    } catch (error) {
      console.error('FALHA CRÍTICA AO BUSCAR USUÁRIOS:', error);
      setUsers([]); 
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUsers();
  }, [refreshUsers]);

  // Criar
  const addUser = async (userData: ICreateUser) => {
    try {
      const newUser = await userService.registerUser(userData);
      setUsers((prev) => [...prev, newUser]);
    } catch (error) {
      console.error('FALHA CRÍTICA AO CADASTRAR:', error);
      throw error;
    }
  };

  // Atualizar (Novo)
  const updateUser = async (id: string, userData: IUpdateUser) => {
    try {
      const updatedUser = await userService.updateUser(id, userData);
      
      // Atualiza o estado local substituindo o item antigo pelo novo
      setUsers((prev) => 
        prev.map((user) => (user.id === id ? updatedUser : user))
      );
    } catch (error) {
      console.error('FALHA CRÍTICA AO ATUALIZAR:', error);
      throw error;
    }
  };

  // Deletar (Novo)
  const removeUser = async (id: string) => {
    try {
      await userService.deleteUser(id);
      
      // Atualiza o estado local removendo o item da lista
      setUsers((prev) => prev.filter((user) => user.id !== id));
    } catch (error) {
      console.error('FALHA CRÍTICA AO DELETAR:', error);
      throw error;
    }
  };

  return (
    <UserContext.Provider value={{ users, loading, addUser, updateUser, removeUser, refreshUsers }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => useContext(UserContext);