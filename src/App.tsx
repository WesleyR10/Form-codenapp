import '@/styles/global.scss';
import './App.scss';
import { JSX } from 'react';
import UserRegistrationForm from './components/UserRegistrationForm';
import FloatingParticles from './components/FloatingParticles';

function App(): JSX.Element {
  return (
    <div className="App">
      <FloatingParticles />
      <div className="app-container container">
        <header className="app-header">
          <h1>Cadastro de Usuário</h1>
          <p>Crie sua conta e aproveite todos os recursos</p>
        </header>
        <main className="app-main">
          <UserRegistrationForm />
        </main>
      </div>
    </div>
  );
}

export default App;