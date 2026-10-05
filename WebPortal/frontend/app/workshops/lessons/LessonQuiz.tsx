"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";

type Question = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export function LessonQuiz({ questions }: { questions: Question[] }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);

    if (index === questions[currentQuestion].correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden">
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"></div>
        
        <h3 className="text-3xl font-bold text-white mb-2 relative z-10">Quiz Complete!</h3>
        <p className="text-slate-400 mb-8 relative z-10">Let's see how much you learned.</p>
        
        <div className="text-6xl font-black mb-8 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent relative z-10">
          {score} / {questions.length}
        </div>
        
        <div className="relative z-10">
          {score === questions.length ? (
            <p className="text-green-400 font-bold mb-8 text-lg">Flawless victory! You are ready to build.</p>
          ) : score >= questions.length / 2 ? (
            <p className="text-amber-400 font-bold mb-8 text-lg">Not bad, but you might want to review the lesson.</p>
          ) : (
            <p className="text-red-400 font-bold mb-8 text-lg">Did you even read the lesson? Try again!</p>
          )}
        </div>

        <button 
          onClick={resetQuiz}
          className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-xl transition-colors relative z-10"
        >
          Retake Quiz
        </button>
      </div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-xl font-bold text-white">Knowledge Check</h3>
        <div className="text-slate-500 font-mono text-sm font-bold bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
          {currentQuestion + 1} / {questions.length}
        </div>
      </div>

      <div className="mb-8">
        <h4 className="text-2xl text-slate-100 font-medium leading-relaxed">{q.question}</h4>
      </div>

      <div className="grid gap-4 mb-8">
        {q.options.map((option, index) => {
          let stateClass = "bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500 hover:bg-slate-800/80";
          let icon = null;
          
          if (isAnswered) {
            if (index === q.correctIndex) {
              stateClass = "bg-green-500/10 border-green-500/50 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.1)]";
              icon = <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />;
            } else if (index === selectedAnswer) {
              stateClass = "bg-red-500/10 border-red-500/50 text-red-400";
              icon = <XCircle className="w-5 h-5 text-red-500 ml-auto" />;
            } else {
              stateClass = "bg-slate-800/50 border-slate-800 text-slate-500 opacity-50";
            }
          }

          return (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={isAnswered}
              className={`flex items-center text-left w-full p-5 rounded-2xl border-2 transition-all ${stateClass} ${!isAnswered && 'active:scale-[0.98]'}`}
            >
              <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center mr-4 flex-shrink-0 font-bold opacity-70">
                {String.fromCharCode(65 + index)}
              </div>
              <span className="text-lg">{option}</span>
              {icon}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {isAnswered && (
          <motion.div 
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            className="overflow-hidden"
          >
            <div className={`p-6 rounded-2xl mb-8 border-l-4 ${selectedAnswer === q.correctIndex ? 'bg-green-950/30 border-green-500' : 'bg-red-950/30 border-red-500'}`}>
              <h5 className={`font-bold mb-2 ${selectedAnswer === q.correctIndex ? 'text-green-400' : 'text-red-400'}`}>
                {selectedAnswer === q.correctIndex ? 'Correct!' : 'Incorrect.'}
              </h5>
              <p className="text-slate-300 leading-relaxed">{q.explanation}</p>
            </div>
            
            <div className="flex justify-end">
              <button
                onClick={nextQuestion}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] active:scale-95 flex items-center gap-2"
              >
                {currentQuestion < questions.length - 1 ? 'Next Question' : 'View Results'} &rarr;
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
