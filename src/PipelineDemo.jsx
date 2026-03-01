import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Globe, Lock, RefreshCcw, GraduationCap, ChevronRight, Play, CheckCircle2, Loader2 } from 'lucide-react';

const PipelineDemo = () => {
    const [step, setStep] = useState(0); // 0: Idle, 1: Speaking, 2: ASR, 3: SLM, 4: Mapping, 5: Done
    const [inputText, setInputText] = useState('');

    const demoInput = "nenu ee formula elaa vaadalo artham kaavatledu...";
    const demoASR = "నేను ఈ ఫార్ములా ఎలా వాడాలో అర్థం కావట్లేదు...";
    const demoSVO = "I this formula how to use not understanding...";
    const demoFinal = "Could you please explain how to apply this formula? I am having trouble understanding it.";

    const startDemo = () => {
        setStep(1);
        setInputText('');

        // Typing effect for input
        let i = 0;
        const interval = setInterval(() => {
            setInputText(demoInput.slice(0, i + 1));
            i++;
            if (i === demoInput.length) {
                clearInterval(interval);
                setTimeout(() => setStep(2), 600);
            }
        }, 50);
    };

    useEffect(() => {
        if (step === 2) {
            const t = setTimeout(() => setStep(3), 1500);
            return () => clearTimeout(t);
        }
        if (step === 3) {
            const t = setTimeout(() => setStep(4), 2000);
            return () => clearTimeout(t);
        }
        if (step === 4) {
            const t = setTimeout(() => setStep(5), 2500);
            return () => clearTimeout(t);
        }
    }, [step]);

    const steps = [
        { num: 1, icon: <Mic className="w-6 h-6" />, title: "Student Input (Telugu)", tech: "Multimodal Input" },
        { num: 2, icon: <Globe className="w-6 h-6" />, title: "Bhashini API", tech: "ASR <100ms" },
        { num: 3, icon: <Lock className="w-6 h-6" />, title: "Phi-3-mini SLM", tech: "Private On-Device" },
        { num: 4, icon: <RefreshCcw className="w-6 h-6" />, title: "Syntactical Mapping", tech: "SOV → SVO" },
        { num: 5, icon: <GraduationCap className="w-6 h-6" />, title: "Professor Dashboard", tech: "Silent Output" }
    ];

    return (
        <div className="my-16 flex flex-col items-center w-full max-w-5xl mx-auto">
            {/* Pipeline Navigation / Progress */}
            <div className="flex flex-wrap justify-center items-center gap-2 mb-12 w-full">
                {steps.map((s, idx) => (
                    <React.Fragment key={s.num}>
                        <motion.div
                            className={`relative flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 w-40 min-h-[140px] text-center z-10 ${step >= s.num
                                    ? 'bg-[#231040] border-[#00D4FF] shadow-[0_0_15px_rgba(0,212,255,0.3)]'
                                    : 'bg-[#1a0533] border-[#3d2060] opacity-70'
                                }`}
                            animate={{
                                y: step === s.num ? -5 : 0,
                                scale: step === s.num ? 1.05 : 1
                            }}
                        >
                            {step > s.num && (
                                <div className="absolute -top-2 -right-2 bg-green-500 rounded-full p-0.5">
                                    <CheckCircle2 className="w-4 h-4 text-white" />
                                </div>
                            )}
                            {step === s.num && (
                                <div className="absolute -top-2 -right-2 bg-[#00D4FF] rounded-full p-1 animate-spin">
                                    <Loader2 className="w-3 h-3 text-[#1a0533]" />
                                </div>
                            )}

                            <div className={`flex items-center justify-center w-10 h-10 rounded-full mb-3 ${step >= s.num ? 'bg-gradient-to-br from-[#FF6B35] to-[#00D4FF] text-white' : 'bg-[#3d2060] text-gray-400'
                                }`}>
                                {s.icon}
                            </div>
                            <div className={`text-sm font-bold mb-1 ${step >= s.num ? 'text-white' : 'text-gray-400'}`}>
                                {s.title}
                            </div>
                            <div className="text-[10px] uppercase font-bold text-[#00D4FF] bg-[#00D4FF]/10 px-2 py-1 rounded-full border border-[#00D4FF]/20 mt-auto">
                                {s.tech}
                            </div>
                        </motion.div>

                        {idx < steps.length - 1 && (
                            <div className="hidden md:flex flex-col items-center justify-center w-8">
                                <motion.div
                                    initial={{ opacity: 0.3 }}
                                    animate={{
                                        opacity: step > s.num ? 1 : 0.3,
                                        color: step > s.num ? '#FF6B35' : '#4b5563'
                                    }}
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </motion.div>
                            </div>
                        )}
                    </React.Fragment>
                ))}
            </div>

            {/* Interactive Terminal Demo */}
            <div className="w-full max-w-3xl bg-[#120228] border border-[#3d2060] rounded-2xl overflow-hidden shadow-2xl relative">
                <div className="bg-[#1a0533] border-b border-[#3d2060] px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                        <span className="ml-3 text-xs font-mono text-[#a89bc2]">dignitysync-engine-live-trace</span>
                    </div>
                    <button
                        onClick={startDemo}
                        disabled={step > 0 && step < 5}
                        className="flex items-center gap-2 text-xs font-bold bg-[#FF6B35]/20 hover:bg-[#FF6B35]/40 text-[#FF6B35] border border-[#FF6B35]/40 px-3 py-1.5 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {step === 0 || step === 5 ? <><Play className="w-3 h-3" /> Run Simulation</> : <><Loader2 className="w-3 h-3 animate-spin" /> Processing...</>}
                    </button>
                </div>

                <div className="p-6 font-mono text-sm min-h-[320px] flex flex-col gap-4">
                    <AnimatePresence>
                        {step >= 1 && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col"
                            >
                                <span className="text-gray-500 mb-1">▶ STUDENT_INPUT [TELUGU_ROMANIZED]</span>
                                <span className="text-[#FF4D8F] typing-effect">{inputText}<span className="animate-pulse">_</span></span>
                            </motion.div>
                        )}

                        {step >= 2 && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col mt-2"
                            >
                                <span className="text-gray-500 mb-1">▶ BHASHINI_ASR_DECODE [TELUGU_SCRIPT]</span>
                                <div className="flex items-center gap-2 text-[#00E5A0]">
                                    <span>{demoASR}</span>
                                    {step === 2 && <Loader2 className="w-3 h-3 animate-spin text-[#00E5A0]/60" />}
                                </div>
                            </motion.div>
                        )}

                        {step >= 3 && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col mt-2"
                            >
                                <span className="text-gray-500 mb-1">▶ PHI3_SLM_TRANSLATION [LITERAL_SOV]</span>
                                <div className="flex items-center gap-2 text-[#FFD700]">
                                    <span>{demoSVO}</span>
                                    {step === 3 && <Loader2 className="w-3 h-3 animate-spin text-[#FFD700]/60" />}
                                </div>
                            </motion.div>
                        )}

                        {step >= 4 && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col mt-2"
                            >
                                <span className="text-gray-500 mb-1">▶ SYNTACTICAL_MAPPING_ENGINE [SOV → SVO]</span>
                                <div className="bg-[#231040] border border-[#3d2060] rounded p-3 text-gray-300 text-xs my-2 relative overflow-hidden">
                                    <motion.div
                                        initial={{ left: '-100%' }} animate={{ left: '100%' }} transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity }}
                                        className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-[#00D4FF]/20 to-transparent z-0"
                                    />
                                    <div className="relative z-10 flex justify-between">
                                        <span>Reordering nodes: [Subject][Object][Verb] → [Subject][Verb][Object]</span>
                                        <span className="text-[#00D4FF]">Latency: 42ms</span>
                                    </div>
                                    <div className="relative z-10 text-gray-400 mt-1">Applying Register Transfer (colloquial → academic)...</div>
                                </div>
                            </motion.div>
                        )}

                        {step >= 5 && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col mt-4 bg-[#00D4FF]/10 border border-[#00D4FF]/30 rounded-lg p-4"
                            >
                                <div className="flex items-center gap-2 text-[#00D4FF] font-bold mb-2">
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span>FINAL_OUTPUT [PROFESSOR_DASHBOARD]</span>
                                </div>
                                <span className="text-white text-base">"{demoFinal}"</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default PipelineDemo;
