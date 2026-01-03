
import React from 'react';
import { MathSolution } from '../types';
import MathRenderer from './MathRenderer';

interface SolutionDisplayProps {
  solution: MathSolution;
}

const SolutionDisplay: React.FC<SolutionDisplayProps> = ({ solution }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="glass p-6 rounded-2xl border-l-4 border-indigo-500">
        <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-2">Problem Statement</h3>
        <p className="text-xl font-medium text-gray-100">{solution.question}</p>
      </div>

      <div className="space-y-6">
        <h3 className="text-lg font-bold text-gray-200 border-b border-gray-800 pb-2 flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Step-by-Step Solution
        </h3>
        
        {solution.steps.map((step, index) => (
          <div key={index} className="relative pl-8 border-l border-gray-800 group">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-900 border-2 border-indigo-500 group-hover:scale-125 transition-transform" />
            <div className="mb-8">
              <h4 className="text-indigo-300 font-semibold mb-2">{step.title}</h4>
              <MathRenderer content={step.explanation} className="text-gray-400 mb-3" />
              {step.formula && (
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 overflow-x-auto">
                  <MathRenderer content={`$$${step.formula}$$`} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="glass p-8 rounded-3xl border border-indigo-500/30 bg-indigo-500/5 shadow-2xl shadow-indigo-500/10">
        <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-3">Final Result</h3>
        <div className="text-3xl font-bold text-white">
          <MathRenderer content={`$$${solution.finalAnswer}$$`} />
        </div>
      </div>
    </div>
  );
};

export default SolutionDisplay;
