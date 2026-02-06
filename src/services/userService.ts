// Interfaces
export interface ICreateUser {
  name: string;
  email: string;
  password: string;
}

export interface IUpdateUser {
  name?: string;
  email?: string;
  // Adicione 'password' aqui como opcional se sua rota permitir trocar senha no update
}

export interface User {
  id: string;
  name: string;
  email: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const userService = {
  // --- MÉTODOS EXISTENTES ---
  async getUsers(): Promise<User[]> {
    const response = await fetch(`${API_BASE_URL}/users`);
    if (!response.ok) {
      throw new Error(`Erro na API: ${response.status} - ${response.statusText}`);
    }
    return await response.json();
  },

  async registerUser(user: ICreateUser): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });

    if (!response.ok) {
      throw new Error(`Erro ao salvar: ${response.status} - ${response.statusText}`);
    }
    return await response.json();
  },

  // --- NOVOS MÉTODOS ---

  // PUT: /users/:id
  async updateUser(id: string, user: IUpdateUser): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });

    if (!response.ok) {
      throw new Error(`Erro ao atualizar: ${response.status} - ${response.statusText}`);
    }
    
    // Assume que o backend retorna o usuário atualizado
    return await response.json();
  },

  // DELETE: /users/:id
  async deleteUser(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`Erro ao deletar: ${response.status} - ${response.statusText}`);
    }
    
    // Geralmente DELETE retorna 204 No Content (sem corpo), então retornamos void
  }
};