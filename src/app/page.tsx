"use client";

import { useState, useRef } from "react";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Sparkles, Copy, RefreshCw, Zap, BookOpen, GraduationCap, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const MODES = [
    { id: "10yo", label: "Example like I'm 10", icon: Zap, description: "Simple & Fun" }, // "Explain like I'm 10" -> "Example like I'm 10"? Typos in request? "Explain like I’m 10"
    { id: "new", label: "I'm New Here", icon: BookOpen, description: "Beginner Friendly" },
    { id: "expert", label: "Experienced", icon: GraduationCap, description: "Concise & Tech" },
    { id: "gossip", label: "Gossip Mode", icon: MessageCircle, description: "Spill the Tea" },
];

export default function Home() {
    const [text, setText] = useState("");
    const [mode, setMode] = useState("new");
    const [output, setOutput] = useState("");
    const [loading, setLoading] = useState(false);
    const [thinkingStep, setThinkingStep] = useState("");
    const [copied, setCopied] = useState(false);
    const outputRef = useRef<HTMLDivElement>(null);

    const handleExplain = async () => {
        if (!text.trim()) return;
        setLoading(true);
        setOutput("");

        // Dynamic thinking steps for perceived intelligence
        let steps = ["Reading text...", "Analyzing complexity..."];
        if (mode === "10yo") steps.push("Simplifying concepts...", "Finding fun analogies...");
        else if (mode === "expert") steps.push("Extracting key insights...", "Removing fluff...");
        else if (mode === "gossip") steps.push("Spilling the tea...", "Adding drama...");
        else steps.push("Structuring explanation...", "Drafting clear summary...");

        steps.push("Finalizing...");

        for (const step of steps) {
            setThinkingStep(step);
            await new Promise(r => setTimeout(r, 800)); // Slightly slower for weight
        }

        try {
            const res = await fetch("/api/explain", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text, mode }),
            });
            const data = await res.json();
            if (data.explanation) {
                setOutput(data.explanation);
                // Auto-scroll to output
                setTimeout(() => {
                    outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 100);
            } else {
                setOutput("Error: " + (data.error || "Something went wrong"));
            }
        } catch (err) {
            setOutput("Failed to connect to the clarity engine.");
        } finally {
            setLoading(false);
            setThinkingStep("");
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(output);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const activeMode = MODES.find(m => m.id === mode);

    return (
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-8 flex flex-col items-center font-sans text-slate-900 dark:text-slate-100">
            <div className="w-full max-w-3xl space-y-10">
                {/* Header */}
                <header className="text-center space-y-3 pt-12">
                    <div className="inline-flex items-center justify-center px-4 py-1.5 bg-white dark:bg-slate-900 rounded-full shadow-sm border border-slate-200 dark:border-slate-800 mb-2">
                        <Sparkles className="w-4 h-4 text-indigo-500 mr-2" />
                        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">AI Clarity Engine</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 pb-1">
                        ExplainThis.live
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-lg max-w-md mx-auto font-medium">
                        Understand anything, instantly.
                    </p>
                </header>

                {/* Input Section */}
                <div className="space-y-4">
                    <Card className="p-1 overflow-hidden shadow-xl shadow-slate-200/50 dark:shadow-none border-0 ring-1 ring-slate-200 dark:ring-slate-800 focus-within:ring-indigo-500/50 transition-all duration-300 bg-white dark:bg-slate-900">
                        <Textarea
                            placeholder="Paste the confusing text here. I'll handle the rest."
                            className="min-h-[220px] border-none resize-none text-lg p-6 focus-visible:ring-0 bg-transparent placeholder:text-slate-400 leading-relaxed font-normal"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            maxLength={5000}
                        />
                        <div className="px-6 py-3 flex justify-between items-center text-xs font-medium text-slate-400 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800">
                            <span>{text.length}/5000 chars</span>
                            {text.length > 0 && (
                                <Button variant="ghost" size="sm" onClick={() => setText("")} className="h-6 text-xs hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
                                    Clear
                                </Button>
                            )}
                        </div>
                    </Card>

                    {/* Quick Examples */}
                    {!text && (
                        <div className="flex flex-wrap gap-2 justify-center fade-in slide-in-from-top-2 duration-500">
                            <button onClick={() => setText("The party of the first part hereinafter known as 'The Client' agrees to indemnify the party of the second part...")} className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition-colors">
                                ⚖️ Legal Jargon
                            </button>
                            <button onClick={() => setText("Quantum entanglement is a physical phenomenon that occurs when a group of particles are generated, interacting, or share spatial proximity in a way such that the quantum state of each particle...")} className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition-colors">
                                ⚛️ Quantum Physics
                            </button>
                            <button onClick={() => setText("function reduce(array, callback, initialValue) { let accumulator = initialValue; for (let i = 0; i < array.length; i++) { accumulator = callback(accumulator, array[i]); } return accumulator; }")} className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition-colors">
                                💻 Code Snippet
                            </button>
                        </div>
                    )}

                    <p className="text-center text-xs text-slate-400 dark:text-slate-500 flex items-center justify-center pt-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 opacity-75"></span>
                        Nothing you paste is stored. processed privately.
                    </p>
                </div>

                {/* Controls */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {MODES.map((m) => {
                        const Icon = m.icon;
                        const isSelected = mode === m.id;
                        return (
                            <button
                                key={m.id}
                                onClick={() => setMode(m.id)}
                                className={cn(
                                    "relative flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200",
                                    isSelected
                                        ? "border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500 shadow-sm"
                                        : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:border-indigo-200 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                                )}
                            >
                                <Icon className={cn("w-5 h-5 mb-2", isSelected ? "text-indigo-600" : "text-slate-400")} />
                                <span className={cn("font-semibold text-sm", isSelected ? "text-slate-900 dark:text-white" : "")}>{m.label}</span>
                                <span className="text-[10px] opacity-70 mt-1 font-medium">{m.description}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="flex justify-center pt-2">
                    <Button
                        size="lg"
                        onClick={handleExplain}
                        disabled={!text || loading}
                        className={cn(
                            "w-full md:w-auto min-w-[240px] h-14 text-lg font-semibold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 border-0",
                            loading && "opacity-90 cursor-wait"
                        )}
                    >
                        {loading ? (
                            <div className="flex items-center space-x-2">
                                <RefreshCw className="w-5 h-5 animate-spin" />
                                <span>{thinkingStep}</span>
                            </div>
                        ) : (
                            "Explain This"
                        )}
                    </Button>
                </div>

                {/* Output Section */}
                {output && (
                    <div ref={outputRef} className="animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out scroll-mt-8">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-violet-500/10 blur-3xl -z-10 rounded-[3rem]" />

                            <Card className="overflow-hidden border-0 shadow-2xl shadow-slate-200/60 dark:shadow-none ring-1 ring-slate-200 dark:ring-slate-800 bg-white dark:bg-slate-900">
                                {/* Output Header */}
                                <div className="bg-slate-50 dark:bg-slate-800/50 px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                                    <div className="flex items-center space-x-2">
                                        <div className="p-1.5 bg-white dark:bg-slate-800 rounded-lg shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
                                            {activeMode && <activeMode.icon className="w-4 h-4 text-indigo-500" />}
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Explanation Style</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-slate-200">{activeMode?.label}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="sm" onClick={handleExplain} className="text-slate-500 hover:text-indigo-600">
                                            <RefreshCw className="w-4 h-4 mr-1.5" /> Regenerate
                                        </Button>
                                        <Button variant="outline" size="sm" onClick={copyToClipboard} className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700">
                                            {copied ? <span className="text-green-600 font-medium">Copied!</span> : <><Copy className="w-4 h-4 mr-1.5" /> Copy Result</>}
                                        </Button>
                                    </div>
                                </div>

                                {/* Output Content */}
                                <div className="p-8 md:p-10">
                                    <div className="prose prose-slate dark:prose-invert max-w-none 
                                        prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-slate-900 dark:prose-headings:text-white
                                        prose-h3:text-xl prose-h3:mb-4 prose-h3:mt-8
                                        prose-p:text-lg prose-p:leading-8 prose-p:text-slate-600 dark:prose-p:text-slate-300
                                        prose-li:text-lg prose-li:text-slate-600 dark:prose-li:text-slate-300
                                        prose-strong:text-indigo-600 dark:prose-strong:text-indigo-400 prose-strong:font-semibold
                                        marker:text-indigo-300 dark:marker:text-indigo-700
                                    ">
                                        <ReactMarkdown>{output}</ReactMarkdown>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
