import { useState } from 'react';
import { Heart, Download, Sparkles } from 'lucide-react';
import PersonalContent from './PersonalContent';
import portrait from '../../../assets/keepsake/maci.jpeg';
import postcard from '../../../assets/keepsake/para-maci.png';

export default function ChristmasFinal() {
  const [opened, setOpened] = useState(false);
  const [tab, setTab] = useState('letter');
  const [motion, setMotion] = useState(true);
  return <section className={`maci-world ${motion ? '' : 'motion-off'}`}>
    <div className="maci-stars" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <span key={i} style={{ left: `${(i * 17) % 100}%`, animationDelay: `${i * -.6}s`, animationDuration: `${6 + i % 4}s` }}>{i % 3 ? '✧' : '♡'}</span>)}</div>
    {!opened ? <div className="maci-invitation">
      <span className="album-kicker">24 DE DICIEMBRE · SOLO PARA TI</span>
      <div className="maci-portrait"><img src={portrait} alt="Maci sonriendo y guiñando un ojo" /><Heart className="maci-seal" fill="currentColor" /></div>
      <h3>Hay personas que hacen<br />más bonito el mundo.</h3><p className="maci-script">Tú haces más bonito el mío.</p>
      <button className="primary" onClick={() => setOpened(true)} aria-label="Abrir la caja sorpresa"><Heart size={18} /> Tengo algo para ti, Maci</button>
      <p className="maci-whisper">Hecho con todo el cariño que te tengo.</p>
    </div> : <div className="maci-open">
      <div className="maci-burst" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} style={{transform:`rotate(${i*30}deg)`}}><Heart size={18}/></i>)}</div>
      <header className="maci-heading"><Sparkles size={24}/><h3>Te quiero muchísimo,<br /><em>Maci.</em></h3><p>Y quería que este rincón te lo recordara.</p></header>
      <div className="maci-tabs" role="tablist" aria-label="Tu regalo de Navidad">{[['letter','Para ti, Maci'],['memories','Nuestros recuerdos']].map(([id,label])=><button key={id} id={`tab-${id}`} role="tab" aria-selected={tab===id} aria-controls={`panel-${id}`} onClick={()=>setTab(id)}>{label}</button>)}</div>
      <div role="tabpanel" id="panel-letter" aria-labelledby="tab-letter" hidden={tab!=='letter'}>
        <figure className="maci-postcard"><img src={postcard} alt="Postal con la foto de Maci: Para ti, Maci. Te quiero muchísimo. Qué bonito es coincidir contigo. Gracias por ser tú y por cada momento compartido. Feliz Navidad, con todo mi cariño." /></figure>
        <div className="maci-dedication"><p>Hay cosas que a veces no sé decir tan bien como quisiera. Pero hay una que quiero que tengas muy clara: te quiero mucho, Maci.</p><p>Me importas. Me gusta verte sonreír, compartir contigo las cosas pequeñas y guardar esos momentos que, sin hacer ruido, se vuelven especiales.</p><p>Gracias por ser alguien a quien me nace dedicarle cosas bonitas. Ojalá este regalo te haga sentir un poquito de todo el cariño con el que lo preparé.</p><p className="maci-signature">Por ti, por tu sonrisa<br />y por todo lo bonito que nos queda. ♡</p></div>
        <a className="primary" href={postcard} download="Para-Maci-Navidad.png"><Download size={18}/> Guardar mi postal</a><p className="maci-whisper">Una imagen para conservar este cariño cerquita.</p>
      </div>
      <div role="tabpanel" id="panel-memories" aria-labelledby="tab-memories" hidden={tab!=='memories'}><PersonalContent day={24} includeLetter={false}/></div>
      <p className="maci-ending">Feliz Navidad, mi persona especial.</p>
    </div>}
    <button className="text-button maci-motion" aria-pressed={motion} onClick={()=>setMotion(!motion)}>{motion?'Pausar':'Activar'} animaciones del regalo</button>
  </section>;
}
