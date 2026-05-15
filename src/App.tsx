/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { generateEmailDraft } from './services/geminiService';
import { checkSensitivity, getSensitiveMatches } from './utils/sensitivityChecker';
import { Copy, Download, Save, Pencil, FileText, FileOutput, ChevronLeft, ChevronRight, Search, X, Languages, Sparkles, Wrench, ChevronUp, AlertTriangle } from 'lucide-react';
import { PRESET_TEMPLATES, DraftTemplate } from './constants/templates';
import { ESCALATION_TEMPLATES } from './constants/escalation_templates';
import * as OpenCC from 'opencc-js';

// Initialize converters
const s2t = OpenCC.Converter({ from: 'cn', to: 'hk' });
const t2s = OpenCC.Converter({ from: 'hk', to: 'cn' });

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [functionType, setFunctionType] = useState('Initial basic Troubleshooting');
  const [subMode, setSubMode] = useState('From user to support team');
  const [language, setLanguage] = useState('English');
  const [generatedDraft, setGeneratedDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [suggestion, setSuggestion] = useState('');
  const [showBanner, setShowBanner] = useState(true);
  
  // Autocomplete suggestions mapping
  const AUTOCOMPLETE_MAP: Record<string, string> = {
    'Request PC': ' ID screenshot (include steps in point form)',
    'Request error': ' screenshot',
    'Request login': ' attempt details',
    'Request VPN': ' connection log screenshots',
    'Password reset': ' completed, please check attachment',
    'Request ipconfig': ' /all result screenshot',
    'Request ping': ' -t result to target server',
    'Request tracert': ' result for connectivity check',
    'Request systeminfo': ' summary for hardware details',
    'Request AD': ' account lock status screenshot (Active Directory)',
    'Request Office': ' 365 license status or version info',
    'Request browser': ' version and clear cache/cookies confirmation',
    'Request BitLocker': ' recovery key or encryption status',
    'Request Outlook': ' profile repair or OST file location',
    'Request Teams': ' version and sign-in error logs',
    'Request restart': ' of the machine and confirmation of issue persistence',
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setPrompt(value);

    if (!value.trim()) {
      setSuggestion('');
      return;
    }

    // Match the end of the input, ignoring trailing spaces for the trigger
    const trimmedValue = value.replace(/\s+$/, '');
    const match = Object.keys(AUTOCOMPLETE_MAP).find(key => 
      trimmedValue.toLowerCase().endsWith(key.toLowerCase())
    );
    
    if (match) {
      // Ensure we don't duplicate the space if it's already there
      const needsSpace = !value.endsWith(' ') && !AUTOCOMPLETE_MAP[match].startsWith(' ');
      setSuggestion((needsSpace ? ' ' : '') + AUTOCOMPLETE_MAP[match]);
    } else {
      setSuggestion('');
    }
  };

  const textAreaRef = React.useRef<HTMLTextAreaElement>(null);
  const ghostRef = React.useRef<HTMLDivElement>(null);
  const mainContentRef = React.useRef<HTMLDivElement>(null);

  const [showBackToTop, setShowBackToTop] = useState(false);

  const handleMainScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (e.currentTarget.scrollTop > 400) {
      setShowBackToTop(true);
    } else {
      setShowBackToTop(false);
    }
  };

  const scrollToTop = () => {
    if (mainContentRef.current) {
      mainContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (ghostRef.current) {
      ghostRef.current.scrollTop = e.currentTarget.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab' && suggestion) {
      e.preventDefault();
      setPrompt(prev => prev + suggestion);
      setSuggestion('');
    }
  };
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'generator' | 'templates' | 'escalation_templates'>('generator');
  const [templateLang, setTemplateLang] = useState<'English' | 'Chinese'>('English');
  const [templateSearch, setTemplateSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [templateChineseFormat, setTemplateChineseFormat] = useState<'simp' | 'trad'>('simp');

  useEffect(() => {
    // Reset filters when switching between template tabs
    setSelectedCategory('All');
    setTemplateSearch('');
    if (activeTab === 'escalation_templates') {
      setTemplateLang('English');
    }
  }, [activeTab]);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.height = `${textAreaRef.current.scrollHeight}px`;
    }
  }, [prompt]);

  const handleGenerate = async () => {
    const sensitivityError = checkSensitivity(prompt);
    if (sensitivityError) {
      setError(sensitivityError);
      setGeneratedDraft('');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const draft = await generateEmailDraft(prompt, functionType === 'Instant information convey' ? `${functionType} - ${subMode}` : functionType, language);
      setGeneratedDraft(draft);
    } catch (e) {
      setError('Failed to generate draft. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setShowToast(true);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const renderInputHighlights = (text: string) => {
    const sensitiveWords = getSensitiveMatches(text);
    if (sensitiveWords.length === 0) return <span className="text-transparent select-none">{text}</span>;

    // Create a combined regex for all sensitive words
    const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(`(${sensitiveWords.map(esc).join('|')})`, 'gi');
    
    const parts = text.split(pattern);
    return parts.map((part, i) => {
      const isSensitive = sensitiveWords.some(sw => sw.toLowerCase() === part.toLowerCase());
      return isSensitive ? (
        <mark key={i} className="bg-red-500/30 text-transparent border-b-2 border-red-500 rounded-sm select-none">
          {part}
        </mark>
      ) : (
        <span key={i} className="text-transparent select-none">{part}</span>
      );
    });
  };

  const renderHighlightedText = (text: string, search: string) => {
    if (!search.trim()) return text;
    const parts = text.split(new RegExp(`(${search})`, 'gi'));
    return parts.map((part, i) => 
      part.toLowerCase() === search.toLowerCase() ? 
        <mark key={i} className="bg-teal-500/40 text-teal-100 rounded-px">{part}</mark> : part
    );
  };

  const activeTemplatesData = activeTab === 'escalation_templates' ? ESCALATION_TEMPLATES : PRESET_TEMPLATES;

  return (
    <div className="flex h-screen overflow-hidden bg-[#0b1120] text-slate-300 font-sans">
      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'w-64' : 'w-20'} h-full shrink-0 bg-[#1e293b] border-r border-slate-700 transition-all duration-300 flex flex-col relative z-20`}>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute -right-3 top-10 bg-teal-600 text-white rounded-full p-1 border border-slate-700 z-10 hover:bg-teal-700"
        >
          {isSidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>

        <div className="p-6 mb-8 flex items-center gap-3">
          <div className="w-8 h-8 bg-teal-600 rounded flex items-center justify-center shrink-0">
             <span className="text-white font-bold text-xs">IT</span>
          </div>
          {isSidebarOpen && <h1 className="font-bold text-slate-100 items-center truncate">Email Assistant</h1>}
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          <button 
            onClick={() => setActiveTab('generator')}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${activeTab === 'generator' ? 'bg-teal-600/20 text-teal-400 border border-teal-500/30' : 'hover:bg-slate-800 text-slate-400'}`}
          >
            <Pencil size={20} className="shrink-0" />
            {isSidebarOpen && <span className="font-medium whitespace-nowrap">Created Generator</span>}
          </button>
          
          <button 
            onClick={() => setActiveTab('templates')}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${activeTab === 'templates' ? 'bg-teal-600/20 text-teal-400 border border-teal-500/30' : 'hover:bg-slate-800 text-slate-400'}`}
          >
            <FileText size={20} className="shrink-0" />
            {isSidebarOpen && <span className="font-medium whitespace-nowrap">Template Selector</span>}
          </button>

          <button 
            onClick={() => setActiveTab('escalation_templates')}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${activeTab === 'escalation_templates' ? 'bg-teal-600/20 text-teal-400 border border-teal-500/30' : 'hover:bg-slate-800 text-slate-400'}`}
          >
            <Wrench size={20} className="shrink-0" />
            {isSidebarOpen && <span className="font-medium whitespace-nowrap">Escalation Templates</span>}
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div 
        ref={mainContentRef}
        onScroll={handleMainScroll}
        className="flex-1 overflow-y-auto p-8 relative"
      >
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* New Features Banner */}
          {showBanner && (
            <div className="bg-gradient-to-r from-teal-900/40 to-slate-800/40 border border-teal-500/30 rounded-xl p-5 relative overflow-hidden flex items-start gap-4">
               <div className="p-2 bg-teal-500/20 rounded-lg text-teal-400 shrink-0 mt-1">
                   <Sparkles size={24} />
               </div>
               <div className="flex-1">
                  <h3 className="text-slate-100 font-bold mb-2 flex items-center gap-2">What's New <span className="bg-teal-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold tracking-wider">LATEST</span></h3>
                  <ul className="text-sm text-slate-300 space-y-1.5 list-disc pl-4 marker:text-teal-500/50">
                    <li><strong className="text-slate-200">1-Click Convert:</strong> Generate a Chinese draft, then instantly toggle between Simplified (简体) and Traditional (繁體).</li>
                  </ul>
               </div>
               <button onClick={() => setShowBanner(false)} className="text-slate-400 hover:text-white transition-colors p-1" title="Close">
                  <X size={18} />
               </button>
            </div>
          )}
          
          {activeTab === 'generator' ? (
            <>
              {/* Generator View */}
              <div className="bg-[#1e293b] p-6 rounded-xl border border-slate-700 shadow-xl">
                <h2 className="text-xl font-bold text-slate-100 mb-6 flex items-center gap-2">
                  <Pencil size={20} className="text-teal-500" />
                  Draft Created Generator
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">SELECT FUNCTION</label>
                    <select value={functionType} onChange={(e) => setFunctionType(e.target.value)} className="w-full p-2.5 bg-[#0f172a] border border-slate-700 rounded-lg text-slate-200 outline-none focus:border-teal-500">
                      <option>Initial basic Troubleshooting</option>
                      <option>Instant information convey</option>
                      <option>Basic rephrase sentence generator</option>
                    </select>
                  </div>
                  {functionType === 'Instant information convey' && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">SUB-MODE</label>
                      <select value={subMode} onChange={(e) => setSubMode(e.target.value)} className="w-full p-2.5 bg-[#0f172a] border border-slate-700 rounded-lg text-slate-200 outline-none focus:border-teal-500">
                        <option>From user to support team</option>
                        <option>From support team to user</option>
                      </select>
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">TARGET LANGUAGE</label>
                    <select value={language} onChange={(e) => setLanguage(e.target.value)} className="w-full p-2.5 bg-[#0f172a] border border-slate-700 rounded-lg text-slate-200 outline-none focus:border-teal-500">
                      <option>English</option>
                      <option>Chinese</option>
                      <option>Japanese</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-[#1e293b] p-6 rounded-xl border border-slate-700 flex flex-col shadow-lg">
                  <h3 className="font-semibold text-slate-100 mb-1 flex items-center gap-2">Input Content</h3>
                  <p className="text-xs text-slate-400 mb-4 font-mono uppercase tracking-tighter opacity-70 italic">Paste technical info. Press TAB to complete suggestions.</p>
                  <div className="relative w-full rounded-lg bg-[#0f172a] border border-slate-700 focus-within:ring-1 focus-within:ring-teal-500 overflow-hidden mb-4">
                    <textarea 
                      ref={textAreaRef}
                      value={prompt}
                      onChange={handleInputChange}
                      onKeyDown={handleKeyDown}
                      onScroll={handleScroll}
                      className="w-full min-h-[400px] p-4 bg-transparent text-slate-300 outline-none resize-none relative z-10 font-sans text-sm leading-relaxed overflow-hidden"
                      placeholder="Paste your content here..."
                    />
                    <div 
                      ref={ghostRef}
                      className="absolute top-0 left-0 w-full h-full p-4 pointer-events-none whitespace-pre-wrap font-sans text-sm leading-relaxed z-0 overflow-hidden"
                    >
                      {renderInputHighlights(prompt)}
                      {suggestion && (
                        <>
                          <span className="text-white/30 italic">{suggestion}</span>
                          <span className="ml-2 text-[10px] text-teal-400/40 font-bold animate-pulse inline-block align-middle select-none">
                            [TAB]
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <button onClick={() => setPrompt('')} className="self-start px-6 py-2 bg-[#0f172a] border border-slate-700 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors">Clear</button>
                </div>

                <div className="bg-[#1e293b] p-6 rounded-xl border border-slate-700 flex flex-col shadow-lg">
                  <h3 className="font-semibold text-slate-100 mb-1">Generated Draft</h3>
                  <p className="text-xs text-slate-400 mb-4 font-mono uppercase tracking-tighter opacity-70 italic">Professionally formatted output (2-3 sentences max)</p>
                  <div className={`w-full min-h-[400px] p-4 border border-slate-700 rounded-lg text-slate-300 mb-4 whitespace-pre-wrap flex flex-col ${loading ? 'animate-shimmer' : 'bg-[#0f172a]'}`}>
                    {loading ? (
                      <div className="flex flex-col items-center justify-center h-full space-y-4 py-20">
                         <div className="w-10 h-10 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin"></div>
                         <span className="text-teal-400 font-medium animate-pulse">Generating...</span>
                      </div>
                    ) : error ? (
                      <div className="text-red-400 text-sm font-medium p-4 bg-red-900/20 rounded border border-red-900/30">{error}</div>
                    ) : (
                      generatedDraft || <span className="text-slate-500 italic">Click Generate to create your draft...</span>
                    )}
                  </div>

                  {/* AI Disclaimer */}
                  <div className="mb-4 flex items-start gap-2 text-xs text-amber-500/80 bg-amber-500/10 p-3 rounded-lg border border-amber-500/20">
                     <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                     <p>
                        <strong className="text-amber-500">Disclaimer:</strong> The generated draft is created by AI and might contain mistakes. Please review it carefully before you use it.
                     </p>
                  </div>
                  
                  {/* Chinese Variant Switch */}
                  {language === 'Chinese' && generatedDraft && !loading && (
                    <div className="flex items-center gap-3 mb-4 bg-[#0f172a] p-2 rounded-lg border border-slate-700 self-start">
                      <Languages size={18} className="text-teal-500 ml-2" />
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider pr-2">Convert to:</span>
                      <div className="flex bg-[#1e293b] p-1 rounded-md border border-slate-700">
                         <button 
                            onClick={() => setGeneratedDraft(t2s(generatedDraft))}
                            className="px-4 py-1.5 rounded text-xs font-medium transition-all hover:bg-teal-600 hover:text-white text-slate-300"
                         >
                            Simplified (简体)
                         </button>
                         <button 
                            onClick={() => setGeneratedDraft(s2t(generatedDraft))}
                            className="px-4 py-1.5 rounded text-xs font-medium transition-all hover:bg-teal-600 hover:text-white text-slate-300"
                         >
                            Traditional (繁體)
                         </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <button onClick={handleGenerate} disabled={loading} className="col-span-2 md:col-span-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:opacity-50 transition-all font-medium">
                      {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <Download size={18} />} 
                      {loading ? 'Thinking...' : 'Generate'}
                    </button>
                    <button onClick={() => copyToClipboard(generatedDraft)} className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-all font-medium">
                      <Copy size={18} /> Copy
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0f172a] border border-slate-700 text-slate-300 rounded-lg hover:bg-slate-800 transition-all font-medium">
                      <Save size={18} /> Save
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Template Selector View */}
              <div className="space-y-6 relative">
                <div className="bg-[#1e293b] p-6 rounded-xl border border-slate-700 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 z-30">
                   <div>
                    <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                       {activeTab === 'escalation_templates' ? (
                         <><Wrench size={20} className="text-teal-500" /> Escalation Template Selector</>
                       ) : (
                         <><FileText size={20} className="text-teal-500" /> Draft Template Selector</>
                       )}
                    </h2>
                    <p className="text-xs text-slate-500">Pick a preset template and copy to clipboard</p>
                  </div>
                  
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                     <div className="flex flex-col gap-1 w-full md:w-auto">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Category</label>
                        <select 
                          value={selectedCategory} 
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="px-4 py-2 bg-[#0f172a] border border-slate-700 rounded-lg text-slate-200 outline-none focus:border-teal-500 text-sm h-10 min-w-[180px]"
                        >
                          <option value="All">All Categories</option>
                          {activeTemplatesData.map(cat => (
                            <option key={cat.category} value={cat.category}>{cat.category}</option>
                          ))}
                        </select>
                     </div>

                     <div className="flex flex-col gap-1 w-full md:w-auto">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Search</label>
                        <div className="relative">
                           <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                           <input 
                              type="text" 
                              placeholder="Search templates..." 
                              value={templateSearch}
                              onChange={(e) => setTemplateSearch(e.target.value)}
                              className="pl-10 pr-10 py-2 bg-[#0f172a] border border-slate-700 rounded-lg text-slate-200 outline-none focus:border-teal-500 text-sm h-10 w-full md:w-64"
                           />
                           {templateSearch && (
                             <button 
                               onClick={() => setTemplateSearch('')}
                               className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-teal-400 transition-colors p-0.5"
                               title="Clear search"
                             >
                               <X size={16} />
                             </button>
                           )}
                        </div>
                     </div>

                     {activeTab !== 'escalation_templates' && (
                       <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Language</label>
                          <div className="flex bg-[#0f172a] p-1 rounded-lg border border-slate-700 h-10">
                             <button 
                                onClick={() => setTemplateLang('English')}
                                className={`px-4 py-0 rounded-md text-xs font-medium transition-all ${templateLang === 'English' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                             >
                                English
                             </button>
                             <button 
                                onClick={() => setTemplateLang('Chinese')}
                                className={`px-4 py-0 rounded-md text-xs font-medium transition-all ${templateLang === 'Chinese' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                             >
                                Chinese
                             </button>
                          </div>
                       </div>
                     )}

                     {activeTab !== 'escalation_templates' && templateLang === 'Chinese' && (
                       <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Variant</label>
                          <div className="flex bg-[#0f172a] p-1 rounded-lg border border-slate-700 h-10">
                             <button 
                                onClick={() => setTemplateChineseFormat('simp')}
                                className={`px-3 py-0 rounded-md text-[10px] sm:text-xs font-medium transition-all ${templateChineseFormat === 'simp' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                             >
                                简体
                             </button>
                             <button 
                                onClick={() => setTemplateChineseFormat('trad')}
                                className={`px-3 py-0 rounded-md text-[10px] sm:text-xs font-medium transition-all ${templateChineseFormat === 'trad' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                             >
                                繁體
                             </button>
                          </div>
                       </div>
                     )}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div 
                    key={activeTab + templateLang + selectedCategory + templateSearch + templateChineseFormat}
                    initial={{ rotateX: -15, opacity: 0, scale: 0.95 }}
                    animate={{ rotateX: 0, opacity: 1, scale: 1 }}
                    exit={{ rotateX: 15, opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: "circOut" }}
                    className="flex flex-col space-y-12 pb-10"
                    style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
                  >
                    {activeTemplatesData
                      .filter(cat => templateSearch.trim() !== '' || selectedCategory === 'All' || cat.category === selectedCategory)
                      .map((cat) => {
                      const isCategoryMatch = cat.category.toLowerCase().includes(templateSearch.toLowerCase());
                      const processedTemplates = cat.templates[templateLang].map(t => {
                         if (templateLang === 'Chinese') {
                           return {
                             ...t,
                             name: templateChineseFormat === 'trad' ? s2t(t.name) : t2s(t.name),
                             content: templateChineseFormat === 'trad' ? s2t(t.content) : t2s(t.content)
                           };
                         }
                         return t;
                      });

                      const filteredTemplates = processedTemplates.filter(t => 
                        isCategoryMatch ||
                        t.name.toLowerCase().includes(templateSearch.toLowerCase()) || 
                        t.content.toLowerCase().includes(templateSearch.toLowerCase())
                      );
                      
                      if (filteredTemplates.length === 0) return null;

                      return (
                        <div key={cat.category} className="space-y-4">
                          <div className="flex items-center gap-4 px-1">
                            <h3 className="text-sm font-bold text-teal-400 uppercase tracking-[0.2em] whitespace-nowrap">{cat.category}</h3>
                            <div className="h-px bg-slate-700/50 flex-1"></div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                             {filteredTemplates.map((template) => (
                               <div key={template.id} className="bg-[#1e293b] p-6 rounded-xl border border-slate-700 hover:border-teal-500/50 transition-all group shadow-lg flex flex-col h-full">
                                  <div className="flex items-start justify-between gap-3 mb-4">
                                     <div className="font-bold text-slate-100 text-sm leading-tight">{renderHighlightedText(template.name, templateSearch)}</div>
                                     <button 
                                        onClick={() => copyToClipboard(template.content)}
                                        className="p-2 bg-[#0f172a] text-slate-400 hover:text-teal-400 rounded-lg transition-colors group-hover:bg-teal-600/10 shrink-0"
                                        title="Copy template"
                                     >
                                        <Copy size={16} />
                                     </button>
                                  </div>
                                  <div className="text-xs text-slate-400 leading-relaxed italic flex-1 whitespace-pre-wrap break-words">
                                     "{renderHighlightedText(template.content, templateSearch)}"
                                  </div>
                                  <div className="mt-6 pt-4 border-t border-slate-700/50 flex justify-between items-center opacity-70 group-hover:opacity-100 transition-opacity">
                                     <span className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Uneditable Preset</span>
                                     <button 
                                        onClick={() => copyToClipboard(template.content)}
                                        className="text-xs font-bold text-teal-500 hover:text-teal-400 flex items-center gap-2 px-3 py-1 bg-teal-500/5 rounded-full transition-colors"
                                      >
                                        <Copy size={12} />
                                        Copy
                                      </button>
                                  </div>
                               </div>
                             ))}
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
                
                {((templateSearch || selectedCategory !== 'All') && activeTemplatesData
                   .filter(cat => templateSearch.trim() !== '' || selectedCategory === 'All' || cat.category === selectedCategory)
                   .every(cat => cat.templates[templateLang].map(t => {
                     if (templateLang === 'Chinese') {
                       return {
                         ...t,
                         name: templateChineseFormat === 'trad' ? s2t(t.name) : t2s(t.name),
                         content: templateChineseFormat === 'trad' ? s2t(t.content) : t2s(t.content)
                       };
                     }
                     return t;
                   }).filter(t => 
                     t.name.toLowerCase().includes(templateSearch.toLowerCase()) || 
                     t.content.toLowerCase().includes(templateSearch.toLowerCase()) ||
                     cat.category.toLowerCase().includes(templateSearch.toLowerCase())
                   ).length === 0)) && (
                  <div className="text-center py-20 bg-[#1e293b] rounded-xl border border-dashed border-slate-700">
                    <Search size={40} className="mx-auto text-slate-700 mb-4" />
                    <p className="text-slate-500">No templates found matching your criteria</p>
                  </div>
                )}
              </div>
            </>
          )}
          
        </div>
      </div>

      {/* Copy Toast */}
      {showToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-teal-600 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-bounce z-50">
          <Copy size={18} />
          <span className="font-bold tracking-wide">Copied to Clipboard!</span>
        </div>
      )}

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 bg-teal-600 hover:bg-teal-500 text-white p-3 rounded-full shadow-lg transition-colors z-50 group"
            title="Back to top"
          >
            <ChevronUp size={24} className="group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
