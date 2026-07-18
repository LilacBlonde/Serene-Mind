import { Topbar } from './components/Topbar';
import { Sidebar } from './components/Sidebar';
import { Canvas } from './components/Canvas';
import { RightRail } from './components/RightRail';

function App() {
  return (
    <div className="app">
      <Topbar />
      <div className="app-body">
        <Sidebar />
        <main className="canvas-area">
          <Canvas />
        </main>
        <RightRail />
      </div>
    </div>
  );
}

export default App;
