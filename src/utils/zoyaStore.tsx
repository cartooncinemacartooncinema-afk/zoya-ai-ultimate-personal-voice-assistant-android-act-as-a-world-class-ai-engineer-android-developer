// Zoya AI Unified Memory & State Management Store
// Manages application states, memory banks, tool execution, and voice interface drivers.

import React, { createContext, useContext, useState, useEffect } from 'react';
import { analyzeVoiceInput, ToolCall } from './zoyaBrain';
import { playSound } from './soundEffects';

export type ZoyaState = 'disconnected' | 'connecting' | 'listening' | 'thinking' | 'speaking' | 'executing';

export interface Friend {
	name: string;
	relation: string;
}

export interface Routine {
	id: string;
	title: string;
	time: string;
	active: boolean;
}

export interface Reminder {
	id: string;
	text: string;
	time: string;
	completed: boolean;
}

export interface Task {
	id: string;
	text: string;
	category: string;
	completed: boolean;
}

export interface Note {
	id: string;
	title: string;
	content: string;
	date: string;
}

export interface AppConfig {
	name: string;
	packageName: string;
	logo: string;
}

export interface NotificationItem {
	id: string;
	sender: string;
	text: string;
	app: string;
	receivedAt: string;
	status: 'unread' | 'read' | 'replied';
}

export interface CreativeProject {
	id: string;
	type: 'anime' | 'thumbnail' | 'video';
	title: string;
	description: string;
	details: any;
	createdAt: string;
}

export interface ZoyaContextType {
	// Statuses
	zoyaState: ZoyaState;
	setZoyaState: (state: ZoyaState) => void;
	continuousListening: boolean;
	setContinuousListening: (active: boolean) => void;
	backgroundMode: boolean;
	setBackgroundMode: (active: boolean) => void;
	speechEnabled: boolean;
	setSpeechEnabled: (enabled: boolean) => void;
	micPermission: boolean;
	requestMicPermission: () => Promise<boolean>;

	// Waveform variables
	soundLevel: number; // 0 to 100 for visualizer animations
	userSpeechTranscript: string;
	zoyaSpeechOutput: string;

	// Memory Banks
	userName: string;
	setUserName: (name: string) => void;
	friends: Friend[];
	addFriend: (name: string, relation: string) => void;
	removeFriend: (name: string) => void;
	routines: Routine[];
	toggleRoutine: (id: string) => void;
	reminders: Reminder[];
	addReminder: (text: string, time: string) => void;
	removeReminder: (id: string) => void;
	tasks: Task[];
	addTask: (text: string, category: string) => void;
	toggleTask: (id: string) => void;
	notes: Note[];
	addNote: (title: string, content: string) => void;
	removeNote: (id: string) => void;

	// Integrations
	notifications: NotificationItem[];
	addNotification: (sender: string, text: string, app: string) => void;
	replyToNotification: (id: string, message: string) => void;
	toolLogs: ToolCall[];
	creativeProjects: CreativeProject[];
	addCreativeProject: (type: 'anime' | 'thumbnail' | 'video', title: string, details: any) => void;

	// Voice Control Functions
	startAssistant: () => Promise<void>;
	stopAssistant: () => void;
	processUserInput: (text: string) => Promise<void>;
	interruptSpeech: () => void;
	triggerWakeWord: () => void;

	// APK/Battery Simulation metrics
	batteryUsageSim: number; // percentage/hr
	cpuUsageSim: number; // percentage
	ramUsageSim: number; // MBs
}

const ZoyaContext = createContext<ZoyaContextType | undefined>(undefined);

export function ZoyaProvider({ children }: { children: React.ReactNode }) {
	// States
	const [zoyaState, setZoyaState] = useState<ZoyaState>('disconnected');
	const [continuousListening, setContinuousListening] = useState<boolean>(true);
	const [backgroundMode, setBackgroundMode] = useState<boolean>(false);
	const [speechEnabled, setSpeechEnabled] = useState<boolean>(true);
	const [micPermission, setMicPermission] = useState<boolean>(false);

	// Visual Waveform Level
	const [soundLevel, setSoundLevel] = useState<number>(0);
	const [userSpeechTranscript, setUserSpeechTranscript] = useState<string>('');
	const [zoyaSpeechOutput, setZoyaSpeechOutput] = useState<string>('');

	// Memories
	const [userName, setUserName] = useState<string>('Commander');
	const [friends, setFriends] = useState<Friend[]>([
		{ name: 'Joy', relation: 'Best Friend' },
		{ name: 'Dad', relation: 'Father' },
		{ name: 'Sora', relation: 'Art Director' }
	]);
	const [routines, setRoutines] = useState<Routine[]>([
		{ id: '1', title: 'Morning AI Briefing', time: '08:00 AM', active: true },
		{ id: '2', title: 'Anime Storyboarding Hour', time: '04:00 PM', active: true },
		{ id: '3', title: 'CapCut Video Rendering Audit', time: '09:30 PM', active: false }
	]);
	const [reminders, setReminders] = useState<Reminder[]>([
		{ id: '1', text: 'Submit CapCut project mockup', time: 'Tomorrow 9:00 AM', completed: false },
		{ id: '2', text: 'Call Dad for dinner', time: 'Today 6:00 PM', completed: true }
	]);
	const [tasks, setTasks] = useState<Task[]>([
		{ id: '1', text: 'Write screenplay scene for Neo-Tokyo Anime', category: 'Creative Studio', completed: false },
		{ id: '2', text: 'Download gaming thumbnail assets', category: 'Design', completed: true },
		{ id: '3', text: 'Check WhatsApp replies from Joy', category: 'Android System', completed: false }
	]);
	const [notes, setNotes] = useState<Note[]>([
		{ id: '1', title: 'Zoya Brain Rules', content: 'Always remain confident, sassy, but extremely caring. Keep the user motivated!', date: 'Today' },
		{ id: '2', title: 'CapCut Workflow Ideas', content: 'Use quick 3s dynamic intros followed by heavy beat drops and color grading LUTs.', date: 'Yesterday' }
	]);

	// Integrations
	const [notifications, setNotifications] = useState<NotificationItem[]>([
		{ id: '1', sender: 'Joy', text: "Hey! Let's edit that thumbnail concept tonight.", app: 'WhatsApp', receivedAt: '2 mins ago', status: 'unread' },
		{ id: '2', sender: 'Sora', text: 'Your anime scenario draft looks super clean!', app: 'Telegram', receivedAt: '15 mins ago', status: 'read' }
	]);
	const [toolLogs, setToolLogs] = useState<ToolCall[]>([]);
	const [creativeProjects, setCreativeProjects] = useState<CreativeProject[]>([
		{
			id: 'p1',
			type: 'anime',
			title: 'Neo-Tokyo: Cyber Rebellion',
			description: 'Story of a renegade animator who hacks billboards to display revolutionary anime art.',
			details: { sceneCount: 4, leadCharacter: 'Ren the Pixel Renegade', style: 'Neon Cyberpunk 80s' },
			createdAt: 'Today'
		}
	]);

	// Hardware/Battery simulator parameters
	const [batteryUsageSim, setBatteryUsageSim] = useState<number>(1.2); // 1.2% per hour
	const [cpuUsageSim, setCpuUsageSim] = useState<number>(3); // 3%
	const [ramUsageSim, setRamUsageSim] = useState<number>(42); // 42MB

	// Load memory banks from LocalStorage on mount
	useEffect(() => {
		try {
			if (typeof window !== 'undefined') {
				const savedName = localStorage.getItem('zoya_userName');
				if (savedName) setUserName(savedName);

				const savedFriends = localStorage.getItem('zoya_friends');
				if (savedFriends) setFriends(JSON.parse(savedFriends));

				const savedRoutines = localStorage.getItem('zoya_routines');
				if (savedRoutines) setRoutines(JSON.parse(savedRoutines));

				const savedReminders = localStorage.getItem('zoya_reminders');
				if (savedReminders) setReminders(JSON.parse(savedReminders));

				const savedTasks = localStorage.getItem('zoya_tasks');
				if (savedTasks) setTasks(JSON.parse(savedTasks));

				const savedNotes = localStorage.getItem('zoya_notes');
				if (savedNotes) setNotes(JSON.parse(savedNotes));

				const savedProjects = localStorage.getItem('zoya_projects');
				if (savedProjects) setCreativeProjects(JSON.parse(savedProjects));

				const savedTools = localStorage.getItem('zoya_tools');
				if (savedTools) setToolLogs(JSON.parse(savedTools));
			}
		} catch (e) {
			console.error('Error loading memory banks:', e);
		}
	}, []);

	// Save to LocalStorage helpers
	const saveMemoryToDisk = (key: string, data: any) => {
		try {
			if (typeof window !== 'undefined') {
				localStorage.setItem(key, typeof data === 'string' ? data : JSON.stringify(data));
			}
		} catch (e) {
			console.error(`Error saving ${key} to disk:`, e);
		}
	};

	// Actions
	const handleSetUserName = (name: string) => {
		setUserName(name);
		saveMemoryToDisk('zoya_userName', name);
	};

	const addFriend = (name: string, relation: string) => {
		const updated = [...friends, { name, relation }];
		setFriends(updated);
		saveMemoryToDisk('zoya_friends', updated);
	};

	const removeFriend = (name: string) => {
		const updated = friends.filter(f => f.name !== name);
		setFriends(updated);
		saveMemoryToDisk('zoya_friends', updated);
	};

	const toggleRoutine = (id: string) => {
		const updated = routines.map(r => r.id === id ? { ...r, active: !r.active } : r);
		setRoutines(updated);
		saveMemoryToDisk('zoya_routines', updated);
	};

	const addReminder = (text: string, time: string) => {
		const updated = [...reminders, { id: Date.now().toString(), text, time, completed: false }];
		setReminders(updated);
		saveMemoryToDisk('zoya_reminders', updated);
	};

	const removeReminder = (id: string) => {
		const updated = reminders.filter(r => r.id !== id);
		setReminders(updated);
		saveMemoryToDisk('zoya_reminders', updated);
	};

	const addTask = (text: string, category: string) => {
		const updated = [...tasks, { id: Date.now().toString(), text, category, completed: false }];
		setTasks(updated);
		saveMemoryToDisk('zoya_tasks', updated);
	};

	const toggleTask = (id: string) => {
		const updated = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
		setTasks(updated);
		saveMemoryToDisk('zoya_tasks', updated);
	};

	const addNote = (title: string, content: string) => {
		const updated = [...notes, { id: Date.now().toString(), title, content, date: 'Today' }];
		setNotes(updated);
		saveMemoryToDisk('zoya_notes', updated);
	};

	const removeNote = (id: string) => {
		const updated = notes.filter(n => n.id !== id);
		setNotes(updated);
		saveMemoryToDisk('zoya_notes', updated);
	};

	const addNotification = (sender: string, text: string, app: string) => {
		const updated = [{ id: Date.now().toString(), sender, text, app, receivedAt: 'Just now', status: 'unread' as const }, ...notifications];
		setNotifications(updated);
	};

	const replyToNotification = (id: string, message: string) => {
		const updated = notifications.map(n => n.id === id ? { ...n, status: 'replied' as const, text: `Replied: "${message}"` } : n);
		setNotifications(updated);
	};

	const addCreativeProject = (type: 'anime' | 'thumbnail' | 'video', title: string, details: any) => {
		const updated = [
			{
				id: Date.now().toString(),
				type,
				title,
				description: `Automated dynamic templates drafted with Zoya's companion toolkit.`,
				details,
				createdAt: 'Today'
			},
			...creativeProjects
		];
		setCreativeProjects(updated);
		saveMemoryToDisk('zoya_projects', updated);
	};

	// Request mic permission
	const requestMicPermission = async (): Promise<boolean> => {
		if (typeof window !== 'undefined' && window.navigator?.mediaDevices?.getUserMedia) {
			try {
				const stream = await window.navigator.mediaDevices.getUserMedia({ audio: true });
				setMicPermission(true);
				// Stop stream right after checking so it doesn't drain resource
				stream.getTracks().forEach(track => track.stop());
				return true;
			} catch (err) {
				console.warn('Microphone permission denied', err);
				setMicPermission(false);
				return false;
			}
		}
		setMicPermission(true); // default true for non-web environments
		return true;
	};

	// Speech Recognition and Synthesis Core Ref
	let recognitionRef = React.useRef<any>(null);
	let synthRef = React.useRef<SpeechSynthesis | null>(null);

	// Setup Speech synthesis & sound level visualizer simulation
	useEffect(() => {
		if (typeof window !== 'undefined') {
			synthRef.current = window.speechSynthesis || null;
		}

		// Keep dynamic visualizer levels
		let animationId: number;
		const updateVisualizer = () => {
			if (zoyaState === 'speaking') {
				// Pulse wave simulating speech levels
				const base = 40 + Math.sin(Date.now() / 100) * 30;
				const jitter = Math.random() * 25;
				setSoundLevel(Math.min(100, Math.max(10, base + jitter)));
				setCpuUsageSim(12 + Math.floor(Math.random() * 6));
				setBatteryUsageSim(2.4);
			} else if (zoyaState === 'listening') {
				// Whisper quiet level or mic feedback
				const base = 15 + Math.cos(Date.now() / 150) * 10;
				setSoundLevel(Math.min(50, Math.max(5, base + Math.random() * 8)));
				setCpuUsageSim(8 + Math.floor(Math.random() * 4));
				setBatteryUsageSim(1.8);
			} else if (zoyaState === 'thinking') {
				// Rhythmic thinking glow wave
				setSoundLevel(25 + Math.sin(Date.now() / 200) * 10);
				setCpuUsageSim(18 + Math.floor(Math.random() * 8)); // High CPU during intelligence processing
				setBatteryUsageSim(3.2);
			} else if (zoyaState === 'executing') {
				// High energy rapid spikes
				setSoundLevel(80 + Math.sin(Date.now() / 50) * 20);
				setCpuUsageSim(22 + Math.floor(Math.random() * 5));
				setBatteryUsageSim(4.1);
			} else if (zoyaState === 'connecting') {
				// Soft breathing wave
				setSoundLevel(12 + Math.sin(Date.now() / 400) * 6);
				setCpuUsageSim(4);
				setBatteryUsageSim(1.4);
			} else {
				// Off/idle
				setSoundLevel(0);
				setCpuUsageSim(1.5);
				setBatteryUsageSim(0.8);
			}
			animationId = requestAnimationFrame(updateVisualizer);
		};

		animationId = requestAnimationFrame(updateVisualizer);
		return () => cancelAnimationFrame(animationId);
	}, [zoyaState]);

	// Custom text-to-speech output using Web Speech synthesis
	const speakText = (text: string): Promise<void> => {
		return new Promise((resolve) => {
			setZoyaSpeechOutput(text);
			setZoyaState('speaking');

			if (!synthRef.current) {
				// Simulation fallback if SpeechSynthesis is unavailable
				let delay = text.length * 60; // 60ms per character
				if (delay < 1500) delay = 1500;
				if (delay > 5000) delay = 5000;
				setTimeout(() => {
					if (zoyaState === 'speaking') {
						setZoyaState(continuousListening ? 'listening' : 'disconnected');
					}
					resolve();
				}, delay);
				return;
			}

			// Cancel any current utterances before speaking
			synthRef.current.cancel();

			const utterance = new SpeechSynthesisUtterance(text);
			
			// Select standard female voice if available
			const voices = synthRef.current.getVoices();
			const femaleVoice = voices.find(v => 
				v.name.includes('female') || 
				v.name.includes('Zira') || 
				v.name.includes('Google US English') ||
				v.lang.includes('en-US')
			);
			if (femaleVoice) {
				utterance.voice = femaleVoice;
			}
			
			utterance.rate = 1.05; // Quick, energetic, and young
			utterance.pitch = 1.15; // Slightly higher pitch, feminine
			utterance.volume = 1.0;

			utterance.onend = () => {
				if (zoyaState === 'speaking') {
					if (continuousListening) {
						startListeningLoop();
					} else {
						setZoyaState('disconnected');
					}
				}
				resolve();
			};

			utterance.onerror = (e) => {
				console.error('TTS speech error:', e);
				setZoyaState(continuousListening ? 'listening' : 'disconnected');
				resolve();
			};

			synthRef.current.speak(utterance);
		});
	};

	// Start microphone listening loop
	const startListeningLoop = () => {
		setZoyaState('listening');

		if (typeof window === 'undefined') return;
		const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
		
		if (!SpeechRecognitionClass) {
			console.log('Web Speech Recognition not supported in this browser viewport.');
			return;
		}

		try {
			if (recognitionRef.current) {
				recognitionRef.current.stop();
			}

			const rec = new SpeechRecognitionClass();
			rec.continuous = false;
			rec.interimResults = false;
			rec.lang = 'en-US';

			rec.onstart = () => {
				setUserSpeechTranscript('Listening...');
			};

			rec.onresult = async (event: any) => {
				const resultText = event.results[0][0].transcript;
				setUserSpeechTranscript(resultText);
				await processUserInput(resultText);
			};

			rec.onerror = (err: any) => {
				console.warn('Speech recognition error/timeout:', err.error);
				// If silent timeout, restart if continuous is checked
				if (err.error === 'no-speech' && continuousListening && zoyaState === 'listening') {
					startListeningLoop();
				}
			};

			rec.onend = () => {
				if (zoyaState === 'listening' && continuousListening) {
					// Soft delayed restart to avoid infinite looping noise
					setTimeout(() => {
						if (zoyaState === 'listening') startListeningLoop();
					}, 1200);
				}
			};

			recognitionRef.current = rec;
			rec.start();
		} catch (e) {
			console.error('Failed to boot speech recognition:', e);
		}
	};

	// Interrupt speech synthesized output
	const interruptSpeech = () => {
		if (zoyaState === 'speaking') {
			playSound('click');
			if (synthRef.current) {
				synthRef.current.cancel();
			}
			setZoyaState('listening');
			setUserSpeechTranscript('Interrupted! I am listening...');
			startListeningLoop();
		}
	};

	// Process natural language user voice or keyboard input
	const processUserInput = async (text: string) => {
		if (!text.trim() || text === 'Listening...') return;

		setZoyaState('thinking');
		playSound('thinking');

		// Custom small thinking delay
		await new Promise(resolve => setTimeout(resolve, 800));

		const brainResult = analyzeVoiceInput(text, { userName, friends, reminders });

		// Handle Tool Execution
		if (brainResult.triggeredTool) {
			setZoyaState('executing');
			playSound('success');

			// Register tool logs
			const newTool: ToolCall = {
				id: Date.now().toString(),
				name: brainResult.triggeredTool.name,
				args: brainResult.triggeredTool.args,
				status: 'success',
				responseMessage: brainResult.triggeredTool.instantResponse,
				timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
			};

			setToolLogs(prev => {
				const updated = [newTool, ...prev];
				saveMemoryToDisk('zoya_tools', updated);
				return updated;
			});

			// Perform actual local memory mutations based on tools
			if (brainResult.triggeredTool.name === 'saveMemory') {
				const { key, value } = brainResult.triggeredTool.args;
				if (key === 'userName') {
					handleSetUserName(value);
				} else {
					addNote(`AI Save: ${new Date().toLocaleDateString()}`, value);
				}
			} else if (brainResult.triggeredTool.name === 'createReminder') {
				const { text: rText, time } = brainResult.triggeredTool.args;
				addReminder(rText, time);
			} else if (brainResult.triggeredTool.name === 'replyMessage') {
				const { message } = brainResult.triggeredTool.args;
				// find Joy or other notifications and mark read/replied
				const targetNotif = notifications.find(n => n.sender.toLowerCase() === 'joy');
				if (targetNotif) {
					replyToNotification(targetNotif.id, message);
				}
			} else if (brainResult.triggeredTool.name === 'launchCapCut') {
				addCreativeProject('video', 'CapCut Dynamic Reel', { template: 'speed-ramp-glow', duration: '15s', bgm: 'Lo-Fi Chill Beat' });
			}

			// Soft tool execution transition
			await new Promise(resolve => setTimeout(resolve, 900));
		}

		// Speak response
		await speakText(brainResult.replyText);
	};

	// Start overall Zoya Assistant Core
	const startAssistant = async () => {
		playSound('wake');
		setZoyaState('connecting');

		const allowed = await requestMicPermission();
		
		// 1-second simulated futuristic connecting wave
		await new Promise(resolve => setTimeout(resolve, 1000));

		if (allowed && continuousListening) {
			startListeningLoop();
		} else {
			setZoyaState('listening');
			setUserSpeechTranscript('Microphone loaded. Tap mic or speak!');
		}
	};

	// Stop Assistant Engine
	const stopAssistant = () => {
		playSound('shutdown');
		if (recognitionRef.current) {
			recognitionRef.current.stop();
		}
		if (synthRef.current) {
			synthRef.current.cancel();
		}
		setZoyaState('disconnected');
		setUserSpeechTranscript('System Disconnected');
	};

	// Wake word simulated toggle
	const triggerWakeWord = () => {
		if (zoyaState === 'disconnected') {
			startAssistant();
		} else {
			playSound('wake');
			setZoyaState('listening');
			setUserSpeechTranscript('Listening for command...');
			if (continuousListening) {
				startListeningLoop();
			}
		}
	};

	return (
		<ZoyaContext.Provider
			value={{
				zoyaState,
				setZoyaState,
				continuousListening,
				setContinuousListening,
				backgroundMode,
				setBackgroundMode,
				speechEnabled,
				setSpeechEnabled,
				micPermission,
				requestMicPermission,

				soundLevel,
				userSpeechTranscript,
				zoyaSpeechOutput,

				userName,
				setUserName: handleSetUserName,
				friends,
				addFriend,
				removeFriend,
				routines,
				toggleRoutine,
				reminders,
				addReminder,
				removeReminder,
				tasks,
				addTask,
				toggleTask,
				notes,
				addNote,
				removeNote,

				notifications,
				addNotification,
				replyToNotification,
				toolLogs,
				creativeProjects,
				addCreativeProject,

				startAssistant,
				stopAssistant,
				processUserInput,
				interruptSpeech,
				triggerWakeWord,

				batteryUsageSim,
				cpuUsageSim,
				ramUsageSim
			}}
		>
			{children}
		</ZoyaContext.Provider>
	);
}

export function useZoya() {
	const context = useContext(ZoyaContext);
	if (!context) {
		throw new Error('useZoya must be used within a ZoyaProvider');
	}
	return context;
}
