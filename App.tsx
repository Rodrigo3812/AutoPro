
import React, { useState, useEffect } from 'react';
import { User, View } from './types';
import { USERS } from './constants';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Orcamentos from './components/orcamentos/Orcamentos';
import Clientes from './components/clientes/Clientes';
import Veiculos from './components/veiculos/Veiculos';
import Servicos from './components/servicos/Servicos';
import { DataProvider } from './context/DataContext';

const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [currentView, setCurrentView] = useState<View>('dashboard');

    useEffect(() => {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            setCurrentUser(JSON.parse(savedUser));
            setCurrentView('dashboard');
        }
    }, []);

    const handleLogin = (username: string, password: string): boolean => {
        const user = USERS.find(u => u.username === username && u.password === password);
        if (user) {
            setCurrentUser(user);
            localStorage.setItem('currentUser', JSON.stringify(user));
            setCurrentView('dashboard');
            return true;
        }
        return false;
    };

    const handleLogout = () => {
        setCurrentUser(null);
        localStorage.removeItem('currentUser');
    };
    
    const renderContent = () => {
        switch(currentView) {
            case 'dashboard': return <Dashboard />;
            case 'orcamentos': return <Orcamentos />;
            case 'clientes': return <Clientes />;
            case 'veiculos': return <Veiculos />;
            case 'servicos': return <Servicos />;
            default: return <Dashboard />;
        }
    };

    if (!currentUser) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <DataProvider user={currentUser}>
            <div className="flex h-screen">
                <Sidebar 
                    user={currentUser} 
                    currentView={currentView} 
                    setView={setCurrentView} 
                    onLogout={handleLogout} 
                />
                <main className="flex-1 overflow-auto">
                    {renderContent()}
                </main>
            </div>
        </DataProvider>
    );
};

export default App;
