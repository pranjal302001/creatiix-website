import React from 'react';
import { RotateCcw } from 'lucide-react';
import { useChat } from '../../lib/useChat';
import ChatThread from '../ChatThread';

// Live chatbot for one of the industry demos. `config` comes from that demo's data file;
// the persona itself lives on the server (server/chatCore.js), picked by `config.bot`.
export default function IndustryChat({ config, icon: Icon, color }) {
    const chat = useChat({ bot: config.bot, greeting: config.greeting });

    return (
        <div className="glass !bg-background/70 h-[560px] flex flex-col overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3 border-b border-ink/10">
                <span className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: color }}><Icon className="w-4 h-4 text-white" /></span>
                <div className="mr-auto">
                    <p className="font-display font-bold text-ink leading-none">{config.name}</p>
                    <p className="font-mono text-xs uppercase tracking-wider text-accent mt-1">Live AI demo</p>
                </div>
                <button onClick={chat.reset} className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink/60 hover:text-accent transition-colors">
                    <RotateCcw className="w-3.5 h-3.5" /> Restart
                </button>
            </div>
            <ChatThread chat={chat} suggestions={config.suggestions} placeholder={config.placeholder} />
        </div>
    );
}
