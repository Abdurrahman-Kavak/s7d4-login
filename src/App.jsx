import { useState } from 'react'
import { Button, ButtonGroup } from 'reactstrap'
import './App.css'
import Login from './components/Login'
import Register from './components/Register'
import Success from './components/Success'
import ResetPassword from './components/ResetPassword'


function App() {
  const [activeTab, setActiveTab] = useState('register');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (isLoggedIn) {
    return <Success onLogout={() => setIsLoggedIn(false)} />
  }

  return (
    <div>
      <div className="d-flex justify-content-center pt-4 position-absolute w-100" style={{ zIndex: 10 }}>
        <ButtonGroup className="shadow-sm">
          <Button color={activeTab === 'login' ? 'primary' : 'light'} onClick={() => setActiveTab('login')}>Giriş</Button>
          <Button color={activeTab === 'register' ? 'primary' : 'light'} onClick={() => setActiveTab('register')}>Kayıt Ol</Button>
        </ButtonGroup>
      </div>

      {activeTab === 'login' && (
        <Login 
          onLoginSuccess={() => setIsLoggedIn(true)} 
          onRegisterClick={() => setActiveTab('register')} 
          onResetClick={() => setActiveTab('reset')}
        />
      )}
      {activeTab === 'register' && <Register onLoginClick={() => setActiveTab('login')} />}
      {activeTab === 'reset' && <ResetPassword onLoginClick={() => setActiveTab('login')} />}
    </div>
  )
}

export default App
