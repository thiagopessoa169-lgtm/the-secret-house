import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, Sparkles } from '@react-three/drei'
import { Compass, Eye, House, Info, Maximize2, RotateCcw, Volume2 } from 'lucide-react'
import { HouseWorld } from './world/HouseWorld'

export default function App() {
  const [showInfo, setShowInfo] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="/"><span className="brand-mark"><House size={19}/></span><span>THE SECRET <b>HOUSE</b></span></a>
      <div className="top-actions"><span className="build-label"><i/> PROTÓTIPO 3D</span>
        <button className="icon-button" onClick={() => setShowInfo(v => !v)} aria-label="Informações"><Info size={18}/></button>
        <button className={`icon-button ${soundOn ? 'active' : ''}`} onClick={() => setSoundOn(v => !v)} aria-label="Som"><Volume2 size={18}/></button>
      </div>
    </header>
    <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><span/> UM MISTÉRIO. UMA CASA. UMA PERSEGUIÇÃO.</div>
        <h1>Há algo estranho<br/><em>nesta vizinhança.</em></h1>
        <p>Explore o jardim, observe a casa e descubra seus segredos. A aventura está apenas começando.</p>
        <div className="hero-meta"><span><Eye size={15}/> VISÃO DE EXPLORAÇÃO</span><span><Compass size={15}/> CÂMERA LIVRE</span></div>
      </div>
      <div className="scene-card"><div className="scene-topline"><span><i/> CENA INTERATIVA</span><span className="scene-hint"><Maximize2 size={13}/> ARRASTE PARA GIRAR · PINÇA PARA ZOOM</span></div>
        <div className="scene"><Canvas shadows dpr={[1,1.7]} camera={{position:[15,11,18],fov:39}}>
          <color attach="background" args={['#9cb3c6']}/><fog attach="fog" args={['#9cb3c6',24,52]}/>
          <ambientLight intensity={0.8}/><directionalLight castShadow position={[-10,17,11]} intensity={2.35} color="#ffe0a6" shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-22} shadow-camera-right={22} shadow-camera-top={22} shadow-camera-bottom={-22}/>
          <Suspense fallback={null}><HouseWorld/><Sparkles count={70} scale={[25,9,25]} size={2.2} speed={0.22} opacity={0.55} color="#ffe9a6"/><Environment preset="sunset"/></Suspense>
          <OrbitControls makeDefault target={[0,3.1,0]} minDistance={10} maxDistance={32} minPolarAngle={0.35} maxPolarAngle={1.42} enablePan={false} rotateSpeed={0.55} zoomSpeed={0.8}/>
        </Canvas><div className="scene-vignette"/><div className="scene-caption"><span className="live-dot"/> JARDIM DA CASA · FIM DE TARDE</div></div>
      </div>
    </section>
    {showInfo && <aside className="info-panel"><b>Como explorar</b><p>Computador: clique e arraste para girar a câmera; use a roda do mouse para aproximar.</p><p>Celular: arraste com um dedo para girar e use dois dedos para aproximar ou afastar.</p><p>Esta etapa apresenta somente o cenário-base. Personagens, movimentação e multiplayer entram nas próximas etapas.</p></aside>}
    <footer className="bottom-bar"><div className="status"><span className="status-dot"/> CENÁRIO BASE CARREGADO</div><div className="footer-center">CONCEPT BUILD <span>·</span> 02</div><button className="reset-button" onClick={() => window.location.reload()}><RotateCcw size={14}/> REINICIAR CENA</button></footer>
  </main>
}