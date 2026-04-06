import Scene from './components/Scene';
import './App.css';

function App() {
  return (
    <div className="app">
      <Scene />
      <div style={{ position: 'absolute', top: 20, left: 20, color: 'white', pointerEvents: 'none', zIndex: 10 }}>
        <h1>Realistic 3D Scroll</h1>
        <p>Scroll to rotate the model.</p>
      </div>
    </div>
  );
}

export default App;
