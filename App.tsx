
import React, { useState } from 'react';
import AuthScreen from './components/AuthScreen';
import ChatScreen from './components/ChatScreen';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  return (
    <div className="w-screen h-screen bg-slate-900 text-white font-sans">
      {isAuthenticated ? (
        <ChatScreen />
      ) : (
        <AuthScreen onAuthSuccess={handleLoginSuccess} />
      )}
    </div>
  );
};

export default App;
