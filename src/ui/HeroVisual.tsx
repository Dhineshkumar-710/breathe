import React, {Suspense, useEffect, useState} from 'react';
import type {Activity} from '../lib/types';

export const particleCount=(pm25:number,large:boolean)=>Math.min(large?5000:2000,Math.max(24,Math.round(24+pm25*8)));
export function shouldUseWebgl(reducedMotion:boolean,available:boolean){return !reducedMotion&&available}
const LazyWebgl=React.lazy(()=>import('./WebglHero'));

function StaticAirway({pm25,activity}:{pm25:number;activity:Activity}){const count=particleCount(pm25,false);return <div className="hero" data-testid="static-airway"><svg viewBox="0 0 760 180" role="img" aria-label={`Static airway illustration with ${count} particles for ${pm25} micrograms per cubic metre`}><path d="M380 18c-50 0-78 42-78 78s28 66 78 66 78-30 78-66-28-78-78-78Z" fill="rgba(150,160,154,.12)" stroke="#87918a" strokeWidth="5"/><path d="M380 100v62M380 100l-47 42M380 100l47 42" fill="none" stroke="#87918a" strokeWidth="4"/>{Array.from({length:Math.min(80,count)},(_,i)=><circle key={i} cx={320+(i*47)%120} cy={42+(i*31)%100} r={2+(i%3)} fill="#d87742" opacity=".75"/> )}</svg><p><b>{pm25} µg/m³ PM2.5</b> · static fallback · {activity} ventilation</p></div>}

export default function HeroVisual({pm25,activity}:{pm25:number;activity:Activity}){const [enhance,setEnhance]=useState(false);const reduced=typeof window!=='undefined'&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;useEffect(()=>{const available=typeof window!=='undefined'&&!!document.createElement('canvas').getContext('webgl');setEnhance(shouldUseWebgl(reduced,available));},[reduced]);return enhance?<Suspense fallback={<StaticAirway pm25={pm25} activity={activity}/>}><LazyWebgl pm25={pm25} activity={activity}/></Suspense>:<StaticAirway pm25={pm25} activity={activity}/>}
