
import React from 'react';
import { type Message, Sender, type Source } from '../types';
import { UserIcon, AiIcon } from './icons';

interface ChatMessageProps {
  message: Message;
}

const SourceLink: React.FC<{ source: Source; index: number }> = ({ source, index }) => (
    <a 
        href={source.uri} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="flex items-center p-2 bg-slate-700/50 hover:bg-slate-700 rounded-md transition-colors text-xs"
    >
        <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center bg-slate-600 text-slate-300 rounded-full mr-2">
            {index + 1}
        </span>
        <span className="truncate text-slate-300">{source.title}</span>
    </a>
);


const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === Sender.User;

  const formattedText = message.text.split('\n').map((line, index) => (
    <React.Fragment key={index}>
      {line}
      <br />
    </React.Fragment>
  ));

  return (
    <div className={`flex items-start space-x-4 ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
            <AiIcon className="w-5 h-5 text-white" />
        </div>
      )}

      <div className={`max-w-xl ${isUser ? 'order-1' : ''}`}>
        <div
            className={`px-4 py-3 rounded-xl ${
            isUser
                ? 'bg-blue-600 text-white rounded-br-none'
                : 'bg-slate-800 text-slate-200 rounded-bl-none'
            }`}
        >
            <p className="whitespace-pre-wrap">{formattedText}</p>
        </div>
        {message.sources && message.sources.length > 0 && (
            <div className="mt-3">
                <h4 className="text-xs font-semibold text-slate-400 mb-2">Sources:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {message.sources.map((source, index) => (
                        <SourceLink key={index} source={source} index={index} />
                    ))}
                </div>
            </div>
        )}
      </div>

      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center order-2">
          <UserIcon className="w-5 h-5 text-slate-300" />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
