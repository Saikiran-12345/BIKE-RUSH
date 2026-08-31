import React, { useState } from 'react';
import { useGame } from '@/hooks/useGame';

export const GameScreen: React.FC = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-3xl font-black text-white">Game</h1>
          <p className="text-slate-400 text-sm">Bike Rush dashboard and overlays.</p>
        </div>
      </div>
    </div>
  );
};

export default GameScreen;

export const GameSubCard0: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 0}
      </span>
    </div>
  );
};

export const GameSubCard1: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 10}
      </span>
    </div>
  );
};

export const GameSubCard2: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 20}
      </span>
    </div>
  );
};

export const GameSubCard3: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 30}
      </span>
    </div>
  );
};

export const GameSubCard4: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 40}
      </span>
    </div>
  );
};

export const GameSubCard5: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 50}
      </span>
    </div>
  );
};

export const GameSubCard6: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 60}
      </span>
    </div>
  );
};

export const GameSubCard7: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 70}
      </span>
    </div>
  );
};

export const GameSubCard8: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 80}
      </span>
    </div>
  );
};

export const GameSubCard9: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 90}
      </span>
    </div>
  );
};

export const GameSubCard10: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 100}
      </span>
    </div>
  );
};

export const GameSubCard11: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 110}
      </span>
    </div>
  );
};

export const GameSubCard12: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 120}
      </span>
    </div>
  );
};

export const GameSubCard13: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 130}
      </span>
    </div>
  );
};

export const GameSubCard14: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 140}
      </span>
    </div>
  );
};

export const GameSubCard15: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 150}
      </span>
    </div>
  );
};

export const GameSubCard16: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 160}
      </span>
    </div>
  );
};

export const GameSubCard17: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 170}
      </span>
    </div>
  );
};

export const GameSubCard18: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 180}
      </span>
    </div>
  );
};

export const GameSubCard19: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 190}
      </span>
    </div>
  );
};

export const GameSubCard20: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 200}
      </span>
    </div>
  );
};

export const GameSubCard21: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 210}
      </span>
    </div>
  );
};

export const GameSubCard22: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 220}
      </span>
    </div>
  );
};

export const GameSubCard23: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 230}
      </span>
    </div>
  );
};

export const GameSubCard24: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 240}
      </span>
    </div>
  );
};

export const GameSubCard25: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 250}
      </span>
    </div>
  );
};

export const GameSubCard26: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 260}
      </span>
    </div>
  );
};

export const GameSubCard27: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 270}
      </span>
    </div>
  );
};

export const GameSubCard28: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 280}
      </span>
    </div>
  );
};

export const GameSubCard29: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 290}
      </span>
    </div>
  );
};

export const GameSubCard30: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 300}
      </span>
    </div>
  );
};

export const GameSubCard31: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 310}
      </span>
    </div>
  );
};

export const GameSubCard32: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 320}
      </span>
    </div>
  );
};

export const GameSubCard33: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 330}
      </span>
    </div>
  );
};

export const GameSubCard34: React.FC<{ title: string; score?: number }> = (props) => {
  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex justify-between items-center">
      <span className="text-xs font-bold text-slate-400">{props.title}</span>
      <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
        {props.score || 340}
      </span>
    </div>
  );
};
