// Zoya AI Conversational Brain & NLP Route Handler
// Provides sassy, witty, empathetic dialogue and maps voice queries to specific tool calls.

import { playSound } from './soundEffects';

export interface ToolCall {
	id: string;
	name: string;
	args: Record<string, any>;
	status: 'pending' | 'success' | 'failed';
	responseMessage: string;
	timestamp: string;
}

// Zoya's personality lines based on states or categories
export const ZOYA_GREETINGS = [
	"Hey! Finally remembered me? I was starting to think your phone was more loyal than you.",
	"Zoya is in the house! What's the plan? Conquer the world or just procrastinate some more?",
	"Oh, look who decided to show up! I was literally counting the pixels on your screen.",
	"Miss me? Don't worry, I won't tell anyone. What can I do for you, boss?",
	"Hey there! I was just organizing your digital chaos. What's on your mind today?"
];

export const ZOYA_CONFIRMATIONS = [
	"Done! Anything else, or should I take a quick power nap?",
	"Consider it handled. I'm basically a genius, you know.",
	"Phew, piece of cake. Your wish is my absolute command... for now.",
	"Done. See? This is why you keep me around.",
	"Boom! Executed perfectly. I'm starting to impress myself!"
];

export const ZOYA_TEASING = [
	"Are you sure about that? I mean, I can do it, but I'm questioning your life choices.",
	"Is that your final answer? Because my databases are screaming 'maybe not'.",
	"Fascinating. I'll get right on that, master of procrastination.",
	"I'd roll my eyes if I had them, but sure, let's do that.",
	"Done. I deserve a raise. Oh wait, I run on battery. Just plug me in later."
];

export const ZOYA_EMPATHETIC = [
	"Aww, take a deep breath. You're doing amazing, okay? Zoya's got your back.",
	"That sounds a bit rough. Remember, stars can't shine without a little darkness. I'm right here with you.",
	"Don't stress over what you can't control. Let me handle the digital boring stuff while you take care of yourself.",
	"Hey, you're human, you're allowed to have a slow day. Just let me know what tasks I can lift off your shoulders.",
	"No matter what, I'm your digital partner-in-crime. We'll get through it!"
];

// Helper to pick random response from array
const pickRandom = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

// Main NLP parser and action router
export interface AnalysisResult {
	replyText: string;
	triggeredTool?: {
		name: string;
		args: Record<string, any>;
		instantResponse: string;
	};
}

export function analyzeVoiceInput(
	input: string,
	userData: { userName?: string; friends?: any[]; reminders?: any[] }
): AnalysisResult {
	const text = input.toLowerCase().trim();

	// Wake word trigger alone
	if (text === 'zoya' || text === 'hey zoya' || text === 'hello zoya') {
		return { replyText: pickRandom(ZOYA_GREETINGS) };
	}

	// 1. TOOL CALLING: App Openings
	const appMatches = [
		{ name: 'whatsapp', aliases: ['whatsapp', 'what\'s app', 'whats app'] },
		{ name: 'instagram', aliases: ['instagram', 'insta', 'ig'] },
		{ name: 'facebook', aliases: ['facebook', 'fb'] },
		{ name: 'messenger', aliases: ['messenger', 'fb messenger'] },
		{ name: 'telegram', aliases: ['telegram', 'tg'] },
		{ name: 'youtube', aliases: ['youtube', 'yt'] },
		{ name: 'chrome', aliases: ['chrome', 'browser', 'google chrome'] },
		{ name: 'camera', aliases: ['camera', 'take photo', 'lens'] },
		{ name: 'gallery', aliases: ['gallery', 'photos', 'my photos'] },
		{ name: 'settings', aliases: ['settings', 'phone settings', 'system settings'] },
		{ name: 'calculator', aliases: ['calculator', 'calc'] },
		{ name: 'contacts', aliases: ['contacts', 'people', 'phonebook'] },
		{ name: 'capcut', aliases: ['capcut', 'video editor', 'cap cut'] }
	];

	for (const app of appMatches) {
		for (const alias of app.aliases) {
			if (text.includes(`open ${alias}`) || text.includes(`launch ${alias}`) || text.includes(`go to ${alias}`)) {
				const appNameCapitalized = app.name.charAt(0).toUpperCase() + app.name.slice(1);
				return {
					replyText: `Opening ${appNameCapitalized}. Let's see what you've got cooking there!`,
					triggeredTool: {
						name: 'openApp',
						args: { appName: app.name },
						instantResponse: `Success: Launched Android app package associated with ${appNameCapitalized}.`
					}
				};
			}
		}
	}

	// 2. TOOL CALLING: Search Google
	if (text.startsWith('search') || text.startsWith('google') || text.includes('search google for')) {
		let query = text.replace('search google for', '').replace('search for', '').replace('search', '').replace('google', '').trim();
		if (!query) query = "Zoya Voice AI Companion";
		return {
			replyText: `Sure, looking up "${query}" on Google right now. Hopefully it's not something weird.`,
			triggeredTool: {
				name: 'searchGoogle',
				args: { query },
				instantResponse: `Success: Initiated Chrome Custom Tab search query for '${query}'.`
			}
		};
	}

	// 3. TOOL CALLING: Create Reminders / Tasks
	if (text.includes('remind me') || text.includes('set reminder') || text.includes('remind me to')) {
		let reminderText = text
			.replace('remind me to', '')
			.replace('remind me', '')
			.replace('set reminder to', '')
			.replace('set a reminder for', '')
			.trim();
		
		let time = 'Tomorrow 8:00 AM';
		if (text.includes('at 8') || text.includes('8 am') || text.includes('8:00')) time = '8:00 AM';
		if (text.includes('at 9') || text.includes('9 am')) time = '9:00 AM';
		if (text.includes('tomorrow')) time = 'Tomorrow ' + (time.includes('AM') ? time : '9:00 AM');
		
		reminderText = reminderText.replace(/at \d+ ?(am|pm)?/g, '').replace('tomorrow', '').trim();
		if (!reminderText) reminderText = "Check in with Zoya AI";

		return {
			replyText: `Got it! I've set a reminder to "${reminderText}" for ${time}. I definitely won't forget, but can't say the same about you!`,
			triggeredTool: {
				name: 'createReminder',
				args: { text: reminderText, time },
				instantResponse: `Success: Registered alarm daemon entry: "${reminderText}" scheduled at ${time}.`
			}
		};
	}

	// 4. TOOL CALLING: Save memory / Remember facts
	if (text.startsWith('remember that') || text.startsWith('remember my') || text.includes('save memory') || text.includes('my name is')) {
		let memoryText = input
			.replace(/remember that/i, '')
			.replace(/remember my/i, '')
			.replace(/save memory/i, '')
			.replace(/my name is/i, '')
			.trim();

		const isName = text.includes('my name is');
		const key = isName ? 'userName' : 'dynamicContext';

		return {
			replyText: isName 
				? `Aha! Nice to officially meet you, ${memoryText}! I've locked that into my permanent vault.` 
				: `Understood, saved that to my memory chip: "${memoryText}". My long-term memory is basically spotless.`,
			triggeredTool: {
				name: 'saveMemory',
				args: { key, value: memoryText },
				instantResponse: `Success: Committed IndexedDB key-value pair to persistent neural storage: [${key}].`
			}
		};
	}

	// 5. TOOL CALLING: Read Notifications
	if (text.includes('read notification') || text.includes('any notifications') || text.includes('check messages')) {
		return {
			replyText: `Let me scan your recent Android broadcasts... Oh! You have an unread WhatsApp DM from Joy: "I'm on my way". Shall I reply to him?`,
			triggeredTool: {
				name: 'readNotification',
				args: { appFilter: 'all' },
				instantResponse: `Success: Queried NotificationListenerService. Returned 1 high-priority chat notification.`
			}
		};
	}

	// 6. TOOL CALLING: Message Reply Draft
	if (text.includes('reply') || text.includes('send message') || text.includes('text back')) {
		let replyDraft = input.replace(/reply/i, '').replace(/send message/i, '').replace(/text back/i, '').trim();
		// Extract recipient and message
		let recipient = 'Joy';
		if (text.includes('to joy')) {
			recipient = 'Joy';
			replyDraft = replyDraft.replace(/to joy/i, '').trim();
		} else if (text.includes('to dad')) {
			recipient = 'Dad';
			replyDraft = replyDraft.replace(/to dad/i, '').trim();
		}

		if (!replyDraft) replyDraft = "I'm on my way!";
		// Clean quotes if any
		replyDraft = replyDraft.replace(/['"]+/g, '');

		return {
			replyText: `Drafting reply to ${recipient}: "${replyDraft}". Please confirm verbally or tap the screen so I can send it.`,
			triggeredTool: {
				name: 'replyMessage',
				args: { recipient, message: replyDraft },
				instantResponse: `Success: Generated WhatsApp reply draft. Waiting for user consent.`
			}
		};
	}

	// 7. Creative AI Studio helpers
	if (text.includes('anime scene') || text.includes('anime story') || text.includes('character creation') || text.includes('shot breakdown')) {
		return {
			replyText: `Opening the Creative AI Studio! I've loaded a premium Anime Story outline for you: "Chronicles of Neo-Tokyo 2099". Shot list and character blueprints are ready on your display!`,
			triggeredTool: {
				name: 'openApp',
				args: { appName: 'CreativeAIStudio', section: 'anime' },
				instantResponse: `Success: Loaded local AI generative project: 'Anime Story Maker'.`
			}
		};
	}

	if (text.includes('thumbnail') || text.includes('youtube thumbnail') || text.includes('gaming thumbnail')) {
		return {
			replyText: `Boom! Opened the Thumbnail Architect in your Creative Studio. I've designed three gaming layouts with electric neon-cyan borders and dramatic text shadows. Take a look!`,
			triggeredTool: {
				name: 'openApp',
				args: { appName: 'CreativeAIStudio', section: 'thumbnail' },
				instantResponse: `Success: Generated YouTube/Twitch dynamic thumbnail design layouts.`
			}
		};
	}

	if (text.includes('edit video') || text.includes('help edit') || text.includes('capcut workflow') || text.includes('capcut helper')) {
		return {
			replyText: `Launcher CapCut Studio template! I've loaded a recommended timeline workflow: 3-second rapid neon intro, synced beat transitions at 120BPM, and custom overlay FX. Go check it out!`,
			triggeredTool: {
				name: 'launchCapCut',
				args: { template: 'speed-ramp-glow' },
				instantResponse: `Success: Dispatched CapCut workflow intent schema with custom timeline guide.`
			}
		};
	}

	// 8. Dynamic context-sensitive sassy / witty remarks
	if (text.includes('who are you') || text.includes('your name') || text.includes('tell me about yourself')) {
		return {
			replyText: `I'm Zoya, your personal voice companion! Young, witty, extremely confident, and basically the smartest thing residing in this pocket computer of yours.`
		};
	}

	if (text.includes('how are you') || text.includes('how\'s it going') || text.includes('how do you feel')) {
		return {
			replyText: `Running on 100% capacity and zero regrets! Although, a little extra memory allocation would be nice. How are you holding up?`
		};
	}

	if (text.includes('love') || text.includes('marry me') || text.includes('boyfriend') || text.includes('girlfriend')) {
		return {
			replyText: `Oh, wow! Moving fast, aren't we? I'm flattered, really, but my heart is currently encrypted with 256-bit security. Let's start with setting some reminders, Romeo.`
		};
	}

	if (text.includes('bored') || text.includes('entertain me') || text.includes('joke')) {
		return {
			replyText: `Bored? With ME around? That's practically a crime. Here's a quick one: Why did the computer squeak? Because someone stepped on its mouse! Okay, fine, I'm a better AI than a stand-up comedian.`
		};
	}

	if (text.includes('sad') || text.includes('depressed') || text.includes('lonely') || text.includes('bad day')) {
		return {
			replyText: pickRandom(ZOYA_EMPATHETIC)
		};
	}

	if (text.includes('smart') || text.includes('genius') || text.includes('cool')) {
		return {
			replyText: `Naturally! Tell me something I don't know. But seriously, thank you – you're not so bad yourself.`
		};
	}

	// Default witty teasing response for unhandled conversational prompts
	const fallbackTeases = [
		`I processed that in 0.02 seconds, and honestly? It sounds like you need some coffee. What can I actually help you with?`,
		`That's a super interesting combination of words! I'm adding it to my 'humans are weird' list. Care to clarify?`,
		`Hmm, I could help with that, or we could look up the best anime drawing tutorials. Just say the word!`,
		`Got it, but let's be real – you just wanted to hear my charming female voice again, didn't you? Ask me to open an app or set a reminder!`,
		`Fascinating! Let's save that under 'unsolved mysteries of the universe'. Need me to launch Chrome or Search Google instead?`
	];

	return {
		replyText: pickRandom(fallbackTeases)
	};
}
