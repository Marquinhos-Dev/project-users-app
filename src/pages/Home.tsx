import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUsers } from '../context/UserContext';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  Search, 
  UserPlus, 
  Mail, 
  Shield, 
  Loader2, 
  Edit2, 
  Trash2, 
  X, 
  AlertTriangle,
  AlertCircle
} from 'lucide-react';

export const Home = () => {
  const { users, loading, updateUser, removeUser } = useUsers();
  const [search, setSearch] = useState('');

  // Estados para Modais e Edição
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [modalMode, setModalMode] = useState<'edit' | 'delete' | null>(null);
  const [editName, setEditName] = useState('');
  const [editError, setEditError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  // --- Handlers de Abertura de Modal ---
  
  const openEditModal = (user: any) => {
    setSelectedUser(user);
    setEditName(user.name);
    setEditError('');
    setModalMode('edit');
  };

  const openDeleteModal = (user: any) => {
    setSelectedUser(user);
    setModalMode('delete');
  };

  const closeModal = () => {
    setModalMode(null);
    setSelectedUser(null);
    setEditName('');
    setEditError('');
    setIsProcessing(false);
  };

  // --- Lógica de Atualização (com Validação) ---

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;

    // Validações (Mesmas do Register)
    const nameRegex = /^[a-zA-Z\u00C0-\u00FF\s]+$/;
    
    if (!editName.trim()) {
      setEditError('O nome é obrigatório.');
      return;
    } else if (editName.length > 100) {
      setEditError('O nome deve ter menos de 100 caracteres.');
      return;
    } else if (!nameRegex.test(editName)) {
      setEditError('O nome deve conter apenas letras e acentos.');
      return;
    }

    setIsProcessing(true);
    try {
      // Chama o contexto para atualizar apenas o nome
      await updateUser(selectedUser.id, { name: editName });
      closeModal();
    } catch (error) {
      console.error(error);
      setEditError('Erro ao atualizar. Tente novamente.');
    } finally {
      setIsProcessing(false);
    }
  };

  // --- Lógica de Exclusão ---

  const handleDelete = async () => {
    if (!selectedUser) return;
    
    setIsProcessing(true);
    try {
      await removeUser(selectedUser.id);
      closeModal();
    } catch (error) {
      console.error(error);
      alert('Erro ao excluir usuário.'); // Feedback simples para erro de deleção
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-zinc-200 relative">
      <div className="max-w-5xl mx-auto px-4 py-12 md:py-20">
        
        {/* Cabeçalho */}
        <header className="mb-12 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-4xl font-light tracking-tight text-black">Usuários</h1>
              <p className="text-zinc-500 font-light">Gerenciamento centralizado de membros da plataforma.</p>
            </div>
            <Link to="/register">
              <Button className="bg-black hover:bg-zinc-800 text-white border-none rounded-none px-6 py-6 h-auto transition-all duration-300 flex items-center gap-2 shadow-lg shadow-zinc-200">
                <UserPlus size={18} />
                <span>Novo Usuário</span>
              </Button>
            </Link>
          </div>
        </header>

        {/* Filtro */}
        <div className="relative mb-12 group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-black transition-colors">
            <Search size={20} strokeWidth={1.5} />
          </div>
          <Input 
            placeholder="Pesquisar por nome ou e-mail..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-12 py-7 bg-zinc-50 border-zinc-200 focus:border-black focus:ring-0 rounded-none text-lg font-light transition-all"
          />
        </div>

        {/* Lista de Usuários */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-zinc-400">
            <Loader2 className="animate-spin mb-4" size={32} />
            <p className="font-light tracking-widest uppercase text-xs">Carregando dados</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <Card key={user.id} className="group p-6 bg-white border border-zinc-100 hover:border-black transition-all duration-500 rounded-none shadow-none flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 bg-zinc-100 flex items-center justify-center text-zinc-400 group-hover:bg-black group-hover:text-white transition-colors duration-500">
                        <span className="text-xl font-light">{user.name.charAt(0).toUpperCase()}</span>
                      </div>
                      
                      {/* Botões de Ação (Aparecem no hover em desktop ou sempre em mobile) */}
                      <div className="flex gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                        <button 
                          onClick={() => openEditModal(user)}
                          className="p-2 text-zinc-400 hover:text-black hover:bg-zinc-100 transition-colors"
                          title="Editar Nome"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => openDeleteModal(user)}
                          className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Excluir Usuário"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-medium text-black group-hover:translate-x-1 transition-transform duration-500">{user.name}</h3>
                      <div className="flex items-center gap-2 mt-2 text-zinc-500">
                        <Mail size={14} />
                        <span className="text-sm font-light truncate max-w-[200px]">{user.email}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-zinc-50 flex justify-between items-center">
                    <div className="flex items-center gap-1.5 text-zinc-400">
                      <Shield size={14} />
                      <span className="text-[10px] uppercase tracking-widest font-medium">
                        {(user as any).role || 'MEMBRO'}
                      </span>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-24 border border-dashed border-zinc-200">
                <p className="text-zinc-400 font-light tracking-wide">Nenhum usuário encontrado.</p>
              </div>
            )}
          </div>
        )}

        <footer className="mt-24 pt-8 border-t border-zinc-100 text-center">
          <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-300 font-light">
            © 2026 User Management System
          </p>
        </footer>
      </div>

      {/* --- MODAL OVERLAY --- */}
      {modalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm transition-all animate-in fade-in duration-200">
          <div 
            className="bg-white w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200 border border-zinc-200"
            role="dialog"
            aria-modal="true"
          >
            {/* Header do Modal */}
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-light text-black tracking-tight">
                {modalMode === 'edit' ? 'Editar Usuário' : 'Confirmar Exclusão'}
              </h2>
              <button onClick={closeModal} className="text-zinc-400 hover:text-black transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Conteúdo do Modal de EDIÇÃO */}
            {modalMode === 'edit' && (
              <form onSubmit={handleUpdate} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-medium text-zinc-500">Nome Completo</label>
                  <Input 
                    autoFocus
                    value={editName}
                    onChange={(e) => {
                      setEditName(e.target.value);
                      if(editError) setEditError('');
                    }}
                    className={`bg-zinc-50 border-zinc-200 focus:border-black rounded-none py-4 ${editError ? 'border-red-500 focus:border-red-500' : ''}`}
                    placeholder="Nome do usuário"
                  />
                  {editError && (
                    <span className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle size={12} /> {editError}
                    </span>
                  )}
                </div>

                <div className="flex gap-3 pt-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={closeModal}
                    className="flex-1 py-4 border-zinc-200 hover:bg-zinc-50"
                  >
                    Cancelar
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={isProcessing}
                    className="flex-1 bg-black text-white hover:bg-zinc-800 py-4 disabled:opacity-50"
                  >
                    {isProcessing ? <Loader2 className="animate-spin" size={18} /> : 'Salvar Alterações'}
                  </Button>
                </div>
              </form>
            )}

            {/* Conteúdo do Modal de DELEÇÃO */}
            {modalMode === 'delete' && (
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-red-50 text-red-900 border border-red-100">
                  <AlertTriangle className="shrink-0 mt-0.5" size={20} />
                  <div className="text-sm">
                    <p className="font-medium mb-1">Atenção: Ação Irreversível</p>
                    <p className="opacity-90">
                      Você tem certeza que deseja remover o usuário <span className="font-bold">{selectedUser?.name}</span>? 
                      Esta ação não poderá ser desfeita.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={closeModal}
                    className="flex-1 py-4 border-zinc-200 hover:bg-zinc-50"
                  >
                    Cancelar
                  </Button>
                  <Button 
                    onClick={handleDelete} 
                    disabled={isProcessing}
                    className="flex-1 bg-red-600 text-white hover:bg-red-700 border-none py-4 disabled:opacity-50"
                  >
                    {isProcessing ? <Loader2 className="animate-spin" size={18} /> : 'Sim, Excluir'}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};