import { useMemo } from 'react'
import * as THREE from 'three'
type V = [number,number,number]
function Box({p,s,c,r=[0,0,0]}:{p:V;s:V;c:string;r?:V}){return <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s}/><meshStandardMaterial color={c} roughness={0.82}/></mesh>}
function Gable({x,y,z,w,h,d,c}:{x:number;y:number;z:number;w:number;h:number;d:number;c:string}){
 const geo=useMemo(()=>{const sh=new THREE.Shape();sh.moveTo(-w/2,0);sh.lineTo(0,h);sh.lineTo(w/2,0);sh.closePath();return new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false})},[w,h,d])
 return <mesh geometry={geo} position={[x,y,z]} castShadow><meshStandardMaterial color={c} roughness={0.85}/></mesh>
}
function Win({p,w=0.85,h=1.15}:{p:V;w?:number;h?:number}){return <group position={p}>
 <Box p={[0,0,-.04]} s={[w+.3,h+.3,.14]} c="#463d3b"/><Box p={[0,0,.04]} s={[w+.12,h+.12,.07]} c="#d3a36d"/>
 <mesh position={[0,0,.09]}><boxGeometry args={[w,h,.035]}/><meshStandardMaterial color="#ffc36b" emissive="#ff9f42" emissiveIntensity={1.3}/></mesh>
 <Box p={[0,0,.13]} s={[.055,h,.045]} c="#684a3a"/><Box p={[0,0,.13]} s={[w,.055,.045]} c="#684a3a"/>
 <Box p={[0,h/2+.1,.13]} s={[w+.3,.1,.1]} c="#59463e"/><Box p={[0,-h/2-.1,.13]} s={[w+.3,.1,.1]} c="#59463e"/>
 </group>}
function Tree({p,scale=1,tone="#527c4d"}:{p:V;scale?:number;tone?:string}){return <group position={p} scale={scale}>
 <mesh position={[0,1.35,0]} castShadow><cylinderGeometry args={[.2,.34,2.7,7]}/><meshStandardMaterial color="#76513a"/></mesh>
 {[[0,2.9,0,1.2],[-.58,2.55,.12,.78],[.58,2.6,-.1,.82],[.05,3.55,-.1,.78]].map(([x,y,z,r],i)=><mesh key={i} position={[x,y,z]} castShadow><icosahedronGeometry args={[r,1]}/><meshStandardMaterial color={i%2?"#719456":tone} roughness={1} flatShading/></mesh>)}
 </group>}
function Lantern({p}:{p:V}){return <group position={p}><Box p={[0,.85,0]} s={[.11,1.7,.11]} c="#463d38"/><Box p={[0,1.75,0]} s={[.42,.12,.42]} c="#453c38"/><mesh position={[0,1.49,0]}><boxGeometry args={[.26,.42,.26]}/><meshStandardMaterial color="#ffd27b" emissive="#ffb34f" emissiveIntensity={1.7}/></mesh><pointLight position={[0,1.55,0]} color="#ffbd67" intensity={1.1} distance={4}/></group>}
function House(){return <group>
 <Box p={[0,2.05,0]} s={[8.4,4.1,5.5]} c="#d8b17e"/><Box p={[-3.45,1.75,.15]} s={[2.45,3.5,5.8]} c="#b96f53"/><Box p={[3.15,1.65,.2]} s={[2.15,3.3,5.25]} c="#dfc18d"/>
 <Box p={[-.15,5,-.15]} s={[5.45,2,4.35]} c="#c98b63"/><Gable x={-2.875} y={5.95} z={2.03} w={5.45} h={2.35} d={.22} c="#c98b63"/><Gable x={-4.6} y={3.25} z={2.83} w={2.45} h={1.55} d={.18} c="#b96f53"/>
 <Box p={[-1.55,6.35,0]} s={[4.3,.25,5.3]} r={[0,0,-.66]} c="#414653"/><Box p={[1.2,6.35,0]} s={[4.3,.25,5.3]} r={[0,0,.66]} c="#4a4c59"/>
 <Box p={[-3.5,4.75,.1]} s={[3,.24,5.8]} r={[0,0,-.62]} c="#51464a"/><Box p={[-2.25,4.75,.1]} s={[3,.24,5.8]} r={[0,0,.62]} c="#5c4c4c"/>
 <Box p={[2.55,4.45,.15]} s={[2.8,.24,5.25]} r={[0,0,-.6]} c="#57474a"/><Box p={[3.65,4.45,.15]} s={[2.8,.24,5.25]} r={[0,0,.6]} c="#68504b"/>
 <Box p={[-.2,7.68,-.05]} s={[.2,.2,5.45]} c="#775345"/>
 {[-2.55,-1.35,1.25,2.55].map(x=><Box key={x} p={[x,2,2.8]} s={[.12,3.6,.12]} c="#80553f"/>)}<Box p={[0,3.78,2.8]} s={[8.1,.16,.14]} c="#80553f"/>
 <Box p={[0,.32,2.8]} s={[8.7,.3,.35]} c="#806047"/><Box p={[0,.22,3.8]} s={[3.5,.35,2.3]} c="#a17c5c"/>
 {[-1.55,1.55].map(x=><Box key={x} p={[x,1.55,4.58]} s={[.2,2.65,.2]} c="#70513e"/>)}<Box p={[0,2.95,4.58]} s={[3.35,.18,.22]} c="#70513e"/>
 <group position={[0,1.25,2.95]}><Box p={[0,0,0]} s={[1.85,2.55,.2]} c="#513c34"/><Box p={[0,-.06,.13]} s={[1.55,2.3,.08]} c="#986344"/>{[-.5,-.18,.18,.5].map(x=><Box key={x} p={[x,-.05,.19]} s={[.045,2.2,.025]} c="#684936"/>)}<mesh position={[.58,-.02,.24]}><sphereGeometry args={[.075,12,12]}/><meshStandardMaterial color="#e9bd61" metalness={.6}/></mesh></group>
 <Win p={[-2.65,2.2,2.86]} w={.92} h={1.25}/><Win p={[2.62,2.15,2.86]} w={.9} h={1.2}/><Win p={[-.4,5.1,2.12]} w={.9} h={1.1}/><Win p={[1.75,5.1,2.12]} w={.72} h={1.05}/>
 <group position={[.75,5,2.16]}><mesh><boxGeometry args={[1.25,1.65,.06]}/><meshStandardMaterial color="#f4bb62" emissive="#ff9e36" emissiveIntensity={1.5}/></mesh><Box p={[0,0,.055]} s={[.09,1.68,.08]} c="#6b4b3d"/><Box p={[0,0,.06]} s={[1.28,.09,.08]} c="#6b4b3d"/></group>
 <Box p={[2.65,3.65,3.02]} s={[2.45,.14,.82]} c="#80543b"/>{Array.from({length:8},(_,i)=><Box key={i} p={[1.58+i*.31,4,3.37]} s={[.07,.7,.07]} c="#55463e"/>)}<Box p={[2.65,4.36,3.37]} s={[2.5,.08,.08]} c="#55463e"/>
 <group position={[3.75,3.25,-1.45]}><mesh position={[0,2.1,0]} castShadow><cylinderGeometry args={[1.05,1.16,4.2,8]}/><meshStandardMaterial color="#a8755d"/></mesh><mesh position={[0,5.25,0]} castShadow><coneGeometry args={[1.32,2,8]}/><meshStandardMaterial color="#343d50"/></mesh><Win p={[0,2.3,1.04]} w={.68} h={1.1}/><Win p={[0,3.65,1.04]} w={.58} h={.8}/></group>
 <Box p={[-3.1,6.2,-1.35]} s={[.62,1.55,.68]} c="#8b7a70"/><Box p={[-3.1,7.02,-1.35]} s={[.82,.18,.86]} c="#b09a84"/>
 </group>}
function Garden(){const stones=useMemo(()=>Array.from({length:18},(_,i)=>({x:-.2+Math.sin(i*.4)*.48,z:4.9+i*.56,r:.34+(i%3)*.07})),[])
 return <group><mesh rotation={[-Math.PI/2,0,0]} position={[0,-.12,0]} receiveShadow><planeGeometry args={[48,48]}/><meshStandardMaterial color="#54754a" roughness={1}/></mesh>
 {stones.map((s,i)=><mesh key={i} position={[s.x,.015,s.z]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[s.r,7]}/><meshStandardMaterial color={i%2?"#a99883":"#c5b49a"}/></mesh>)}
 {Array.from({length:16},(_,i)=><mesh key={i} position={[-9.2+i*1.22,.55+(i%2)*.1,4.6+Math.sin(i*1.4)*.65]} castShadow><icosahedronGeometry args={[.72+(i%3)*.12,1]}/><meshStandardMaterial color={i%2?"#426b46":"#6c8d50"} flatShading/></mesh>)}
 <Tree p={[-8.8,0,-1.2]} scale={1.4} tone="#587d4c"/><Tree p={[9,0,-2.2]} scale={1.5} tone="#456f49"/><Tree p={[-10.5,0,5]} scale={.95} tone="#67894e"/><Tree p={[10.5,0,5]} scale={1.05} tone="#527a4b"/>
 <group position={[-7,0,3.8]}><Box p={[0,1.05,0]} s={[2.45,2.1,2.25]} c="#9b805d"/><Gable x={-1.225} y={2.1} z={-1.12} w={2.45} h={1} d={2.25} c="#9b805d"/><Box p={[-.48,2.62,0]} s={[1.65,.18,2.55]} r={[0,0,-.62]} c="#574d49"/><Box p={[.48,2.62,0]} s={[1.65,.18,2.55]} r={[0,0,.62]} c="#574d49"/><Box p={[0,.9,1.16]} s={[.85,1.75,.08]} c="#604735"/></group>
 <group position={[6,0,5.8]}><Box p={[0,.68,0]} s={[1.9,.16,.58]} c="#a16b42"/><Box p={[0,1.08,-.23]} s={[1.9,.76,.14]} c="#a16b42"/>{[-.68,.68].map(x=><Box key={x} p={[x,.32,0]} s={[.14,.64,.44]} c="#574637"/>)}</group>
 <Lantern p={[-4.7,0,5.2]}/><Lantern p={[4.7,0,5.2]}/>
 </group>}
export function HouseWorld(){return <group><Garden/><House/></group>}