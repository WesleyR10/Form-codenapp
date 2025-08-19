export interface UserFormData {
  nome: string;
  email: string;
  telefone: string;
  senha: string;
  confirmarSenha: string;
}

export interface SuccessMessageProps {
  userData: UserFormData;
  onNewRegistration: () => void;
}