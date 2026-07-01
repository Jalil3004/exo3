import { useState, useEffect } from 'react';
import logo from './assets/logo.svg';
import './index.css';

const API_URL = 'http://localhost:3000';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [tasks, setTasks] = useState([]);
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    if (token) {
      fetchTasks();
    }
  }, [token]);

  const fetchTasks = async () => {
    try {
      const response = await fetch(`${API_URL}/tasks`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setTasks(data);
      } else if (response.status === 401) {
        handleLogout();
      }
    } catch (error) {
      console.error('Erreur lors de la récupération des tâches:', error);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (response.ok) {
        const data = await response.json();
        setToken(data.token);
        localStorage.setItem('token', data.token);
      } else {
        setLoginError('Identifiants incorrects. Veuillez réessayer.');
      }
    } catch (error) {
      setLoginError('Erreur de connexion au serveur. Le backend est-il allumé ?');
    }
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('token');
    setTasks([]);
    setUsername('');
    setPassword('');
  };

  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = async (e, newStatus) => {
    e.preventDefault();
    const draggedTaskId = parseInt(e.dataTransfer.getData('taskId'));

    setTasks(tasks.map(task => {
      if (task.id === draggedTaskId) {
        return { ...task, status: newStatus };
      }
      return task;
    }));

    try {
      const response = await fetch(`${API_URL}/tasks/${draggedTaskId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!response.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour du statut:', error);
      fetchTasks(); 
    }
  };

  if (!token) {
    return (
      <div className="app-layout">
        <div className="login-page">
          <div className="login-card">
            <h2>Connexion TaskFlow</h2>
            {loginError && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{loginError}</div>}
            
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Nom d'utilisateur</label>
                <input 
                  type="text" 
                  placeholder="Entrez votre pseudo" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Mot de passe</label>
                <input 
                  type="password" 
                  placeholder="Entrez votre mot de passe" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
              <button type="submit" className="btn-primary">Se connecter</button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <nav className="navbar">
        <img src={logo} alt="Logo TaskFlow" style={{ height: '40px' }} />
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button className="logout-btn" onClick={handleLogout}>Déconnexion</button>
        </div>
      </nav>

      <main className="kanban-board">
        <div 
          className="kanban-column"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, 'todo')}
        >
          <div className="col-header todo-title">À faire</div>
          {tasks.filter(t => t.status === 'todo').map(task => (
            <div 
              key={task.id}
              className="task-card task-todo" 
              draggable="true"
              onDragStart={(e) => handleDragStart(e, task.id)}
            >
              <h4 className="task-title">{task.title}</h4>
              <p className="task-desc">{task.description}</p>
            </div>
          ))}
        </div>

        <div 
          className="kanban-column"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, 'doing')}
        >
          <div className="col-header doing-title">En cours</div>
          {tasks.filter(t => t.status === 'doing').map(task => (
            <div 
              key={task.id}
              className="task-card task-doing" 
              draggable="true"
              onDragStart={(e) => handleDragStart(e, task.id)}
            >
              <h4 className="task-title">{task.title}</h4>
              <p className="task-desc">{task.description}</p>
            </div>
          ))}
        </div>

        <div 
          className="kanban-column"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, 'done')}
        >
          <div className="col-header done-title">Terminé</div>
          {tasks.filter(t => t.status === 'done').map(task => (
            <div 
              key={task.id}
              className="task-card task-done" 
              draggable="true"
              onDragStart={(e) => handleDragStart(e, task.id)}
            >
              <h4 className="task-title">{task.title}</h4>
              <p className="task-desc">{task.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;