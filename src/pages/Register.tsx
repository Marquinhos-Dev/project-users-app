import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useUsers } from '../context/UserContext';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { ArrowLeft, UserPlus, Loader2, AlertCircle } from 'lucide-react';

export const Register = () => {
  const navigate = useNavigate();
  const { addUser } = useUsers();

  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({ name: '', email: '', password: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Função de validação
  const validateForm = () => {
    const newErrors = { name: '', email: '', password: '' };
    let isValid = true;

    // --- Validação Nome ---
    // Regex: Letras (a-z), acentos (\u00C0-\u00FF) e espaços (\s)
    const nameRegex = /^[a-zA-Z\u00C0-\u00FF\s]+$/;
    
    if (!formData.name.trim()) {
      newErrors.name = 'O nome é obrigatório.';
      isValid = false;
    } else if (formData.name.length > 100) {
      newErrors.name = 'O nome deve ter menos de 100 caracteres.';
      isValid = false;
    } else if (!nameRegex.test(formData.name)) {
      newErrors.name = 'O nome deve conter apenas letras e acentos.';
      isValid = false;
    }

    // --- Validação Email ---
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'O e-mail é obrigatório.';
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Insira um endereço de e-mail válido.';
      isValid = false;
    }

    // --- Validação Senha ---
    // Regras: 8 chars, 1 maiúscula, 1 minúscula, 1 número, 1 especial
    const hasUpperCase = /[A-Z]/.test(formData.password);
    const hasLowerCase = /[a-z]/.test(formData.password);
    const hasNumber = /[0-9]/.test(formData.password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(formData.password);
    const hasMinLength = formData.password.length >= 8;

    if (!formData.password) {
      newErrors.password = 'A senha é obrigatória.';
      isValid = false;
    } else if (!hasMinLength || !hasUpperCase || !hasLowerCase || !hasNumber || !hasSpecialChar) {
      newErrors.password = 'A senha deve ter min. 8 caracteres, com maiúscula, minúscula, número e símbolo.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Roda a validação antes de prosseguir
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      await addUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      navigate('/');
    } catch (error) {
      console.error(error);
      alert("Erro ao cadastrar usuário. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper para limpar erro quando o usuário digita
  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6 font-sans selection:bg-zinc-200">
      <div className="w-full max-w-lg">
        <Link to="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-black transition-colors mb-8 group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-light tracking-wide">Voltar para a listagem</span>
        </Link>

        <Card className="p-8 md:p-12 bg-white border border-zinc-200 rounded-none shadow-none">
          <div className="mb-10">
            <h1 className="text-3xl font-light text-black mb-2 tracking-tight">Novo Cadastro</h1>
            <p className="text-zinc-500 font-light">Preencha as informações abaixo para registrar um novo usuário.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8" noValidate>
            <div className="space-y-6">
              
              {/* Campo Nome */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-widest font-medium text-zinc-400">Nome Completo</label>
                <Input
                  placeholder="Ex: João da Silva"
                  value={formData.name}
                  onChange={e => handleChange('name', e.target.value)}
                  className={`bg-zinc-50 border-zinc-200 focus:border-black focus:ring-0 rounded-none py-6 transition-all ${errors.name ? 'border-red-500 focus:border-red-500' : ''}`}
                />
                {errors.name && (
                  <span className="text-xs text-red-500 flex items-center gap-1 mt-1">
                    <AlertCircle size={12} /> {errors.name}
                  </span>
                )}
              </div>

              {/* Campo Email */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-widest font-medium text-zinc-400">Endereço de E-mail</label>
                <Input
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={e => handleChange('email', e.target.value)}
                  className={`bg-zinc-50 border-zinc-200 focus:border-black focus:ring-0 rounded-none py-6 transition-all ${errors.email ? 'border-red-500 focus:border-red-500' : ''}`}
                />
                {errors.email && (
                  <span className="text-xs text-red-500 flex items-center gap-1 mt-1">
                    <AlertCircle size={12} /> {errors.email}
                  </span>
                )}
              </div>

              {/* Campo Senha */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-widest font-medium text-zinc-400">Senha de Acesso</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={e => handleChange('password', e.target.value)}
                  className={`bg-zinc-50 border-zinc-200 focus:border-black focus:ring-0 rounded-none py-6 transition-all ${errors.password ? 'border-red-500 focus:border-red-500' : ''}`}
                />
                {errors.password && (
                  <span className="text-xs text-red-500 flex items-center gap-1 mt-1">
                    <AlertCircle size={12} /> {errors.password}
                  </span>
                )}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-black hover:bg-zinc-800 text-white border-none rounded-none py-7 h-auto transition-all duration-300 disabled:bg-zinc-200 disabled:text-zinc-400"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="animate-spin" size={18} />
                  <span>Processando...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <UserPlus size={18} />
                  <span>Finalizar Cadastro</span>
                </div>
              )}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};