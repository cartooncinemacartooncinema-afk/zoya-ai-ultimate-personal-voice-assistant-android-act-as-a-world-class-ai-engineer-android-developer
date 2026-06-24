import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, SafeAreaView, TextInput } from 'react-native';
import { useZoya } from '@/utils/zoyaStore';
import { colors, spacing } from '@/theme';
import VoiceOrb from '@/components/VoiceOrb';
import Waveform from '@/components/Waveform';
import MemoryVault from '@/components/MemoryVault';
import CreativeAIStudio from '@/components/CreativeAIStudio';
import AndroidSimulator from '@/components/AndroidSimulator';
import ApkOptimizer from '@/components/ApkOptimizer';
import { playSound } from '@/utils/soundEffects';

export default function HomeScreen() {
	const zoya = useZoya();
	const [activeDeck, setActiveDeck] = useState<'voice' | 'memory' | 'creative' | 'android' | 'system'>('voice');
	const [textCommand, setTextCommand] = useState('');
	const [showSubtitles, setShowSubtitles] = useState(true);

	// Fast pre-recorded voice commands for simulators/webview previews
	const sampleVoicePrompts = [
		{ label: "👋 Wake Zoya", phrase: "Hey Zoya" },
		{ label: "💬 Open WhatsApp", phrase: "Zoya, open WhatsApp." },
		{ label: "🌐 Open Chrome", phrase: "Zoya, open Chrome." },
		{ label: "🧭 Search Google", phrase: "Search best anime drawing tutorials" },
		{ label: "⏰ Set Reminder", phrase: "Remind me to edit video tomorrow at 8 AM" },
		{ label: "🎬 CapCut Workflow", phrase: "Zoya, help edit this video." },
		{ label: "📖 Anime Story", phrase: "Create anime scene ideas." },
		{ label: "🔔 Read Messages", phrase: "Zoya, read notification." },
	];

	const handleMicPress = () => {
		if (zoya.zoyaState === 'disconnected') {
			zoya.startAssistant();
		} else if (zoya.zoyaState === 'speaking') {
			zoya.interruptSpeech();
		} else {
			zoya.stopAssistant();
		}
	};

	const handleSendTextCommand = () => {
		if (textCommand.trim()) {
			zoya.processUserInput(textCommand.trim());
			setTextCommand('');
		}
	};

	return (
		<SafeAreaView style={styles.safeArea}>
			{/* High-Tech Header / Connection Banner */}
			<View style={styles.statusBarHUD}>
				<View>
					<Text style={styles.hudTitle}>ZOYA AI : SYSTEM CORE</Text>
					<Text style={styles.hudSub}>COGNITIVE VOICE COMPANION</Text>
				</View>
				<View style={styles.hudRight}>
					<View style={[
						styles.latencyIndicator,
						{ backgroundColor: zoya.zoyaState !== 'disconnected' ? colors.success : colors.danger }
					]} />
					<Text style={[
						styles.latencyText,
						{ color: zoya.zoyaState !== 'disconnected' ? colors.success : colors.textMuted }
					]}>
						{zoya.zoyaState !== 'disconnected' ? 'ONLINE (16kHz PCM)' : 'STANDBY'}
					</Text>
				</View>
			</View>

			{/* Main Content Area */}
			<View style={styles.mainBody}>
				{activeDeck === 'voice' && (
					<View style={styles.voiceCoreContainer}>
						{/* Floating Voice Orb Section */}
						<VoiceOrb
							state={zoya.zoyaState}
							soundLevel={zoya.soundLevel}
							onPress={zoya.triggerWakeWord}
						/>

						{/* Subtitle / Speech Holographic Output Bubble */}
						{showSubtitles && (zoya.zoyaSpeechOutput || zoya.userSpeechTranscript) && (
							<View style={styles.subtitleContainer}>
								{zoya.userSpeechTranscript ? (
									<View style={styles.userBubble}>
										<Text style={styles.userLabel}>USER :</Text>
										<Text style={styles.userText}>{zoya.userSpeechTranscript}</Text>
									</View>
								) : null}

								{zoya.zoyaSpeechOutput ? (
									<View style={styles.zoyaBubble}>
										<Text style={styles.zoyaLabel}>ZOYA :</Text>
										<Text style={styles.zoyaText}>{zoya.zoyaSpeechOutput}</Text>
									</View>
								) : null}
							</View>
						)}

						{/* Waveform Visualization */}
						<View style={styles.waveformZone}>
							<Waveform
								active={zoya.zoyaState !== 'disconnected'}
								soundLevel={zoya.soundLevel}
								state={zoya.zoyaState}
							/>
						</View>

						{/* Voice Control Buttons & Utilities */}
						<View style={styles.voiceButtonsRow}>
							{/* Power Button */}
							<Pressable
								style={[
									styles.roundBtn,
									{ borderColor: zoya.zoyaState !== 'disconnected' ? colors.danger : colors.success }
								]}
								onPress={handleMicPress}
							>
								<Text style={[
									styles.roundBtnText,
									{ color: zoya.zoyaState !== 'disconnected' ? colors.danger : colors.success }
								]}>
									{zoya.zoyaState !== 'disconnected' ? '📴' : '🔌'}
								</Text>
								<Text style={styles.roundBtnLabel}>
									{zoya.zoyaState !== 'disconnected' ? 'SHUTDOWN' : 'BOOT UP'}
								</Text>
							</Pressable>

							{/* Central Mic Button */}
							<Pressable
								style={[
									styles.micMainBtn,
									zoya.zoyaState === 'listening' && styles.micMainBtnListening,
									zoya.zoyaState === 'speaking' && styles.micMainBtnSpeaking,
									zoya.zoyaState === 'disconnected' && styles.micMainBtnDisabled,
								]}
								onPress={zoya.triggerWakeWord}
							>
								<Text style={styles.micMainIcon}>🎙️</Text>
							</Pressable>

							{/* Toggle Subtitles Button */}
							<Pressable
								style={[styles.roundBtn, { borderColor: colors.border }]}
								onPress={() => {
									playSound('click');
									setShowSubtitles(!showSubtitles);
								}}
							>
								<Text style={styles.roundBtnText}>💬</Text>
								<Text style={styles.roundBtnLabel}>
									{showSubtitles ? 'HIDE TEXT' : 'SHOW TEXT'}
								</Text>
							</Pressable>
						</View>

						{/* Simulated Vocal Keyboard & Sample Prompts */}
						<View style={styles.simulatorPromptsCard}>
							<Text style={styles.promptsHeader}>SIMULATED VOCAL KEYBOARD & SHORTCUTS</Text>
							
							<View style={styles.keyboardRow}>
								<TextInput
									style={styles.keyboardInput}
									value={textCommand}
									onChangeText={setTextCommand}
									placeholder="Type a vocal prompt to Zoya..."
									placeholderTextColor={colors.textMuted}
									onSubmitEditing={handleSendTextCommand}
								/>
								<Pressable style={styles.keyboardSend} onPress={handleSendTextCommand}>
									<Text style={styles.keyboardSendTxt}>SEND</Text>
								</Pressable>
							</View>

							<ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.promptScroll}>
								{sampleVoicePrompts.map((p, i) => (
									<Pressable
										key={i}
										style={styles.promptBadge}
										onPress={() => {
											setTextCommand(p.phrase);
											zoya.processUserInput(p.phrase);
										}}
									>
										<Text style={styles.promptBadgeText}>{p.label}</Text>
									</Pressable>
								))}
							</ScrollView>
						</View>
					</View>
				)}

				{activeDeck === 'memory' && <MemoryVault />}
				{activeDeck === 'creative' && <CreativeAIStudio />}
				{activeDeck === 'android' && <AndroidSimulator />}
				{activeDeck === 'system' && <ApkOptimizer />}
			</View>

			{/* High-Tech Tab Nav Selector Dock */}
			<View style={styles.tabNavbarDock}>
				{([
					{ id: 'voice', label: 'ZOYA HUD', icon: '🌀' },
					{ id: 'memory', label: 'MEMORY', icon: '🧠' },
					{ id: 'creative', label: 'CREATIVE', icon: '🎨' },
					{ id: 'android', label: 'ANDROID', icon: '⚙️' },
					{ id: 'system', label: 'SYSTEM', icon: '⚡' },
				] as const).map((tab) => (
					<Pressable
						key={tab.id}
						style={[styles.navbarBtn, activeDeck === tab.id && styles.navbarBtnActive]}
						onPress={() => {
							playSound('click');
							setActiveDeck(tab.id);
						}}
					>
						<Text style={[styles.navbarIcon, activeDeck === tab.id && styles.navbarIconActive]}>
							{tab.icon}
						</Text>
						<Text style={[styles.navbarLabel, activeDeck === tab.id && styles.navbarLabelActive]}>
							{tab.label}
						</Text>
					</Pressable>
				))}
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: colors.background,
		paddingTop: 30, // Account for status bar
	},
	statusBarHUD: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingHorizontal: spacing.lg,
		paddingVertical: spacing.md,
		borderBottomWidth: 1,
		borderBottomColor: '#111322',
	},
	hudTitle: {
		fontSize: 14,
		fontWeight: '900',
		color: '#FFF',
		letterSpacing: 2,
		fontFamily: 'System',
	},
	hudSub: {
		fontSize: 9,
		color: colors.accent,
		fontWeight: '800',
		letterSpacing: 1,
		marginTop: 2,
		fontFamily: 'System',
	},
	hudRight: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: 'rgba(28,31,56,0.3)',
		paddingVertical: 4,
		paddingHorizontal: 10,
		borderRadius: 12,
		borderWidth: 0.5,
		borderColor: '#1E2544',
	},
	latencyIndicator: {
		width: 6,
		height: 6,
		borderRadius: 3,
		marginRight: 6,
	},
	latencyText: {
		fontSize: 8,
		fontWeight: '900',
		letterSpacing: 1,
	},
	mainBody: {
		flex: 1,
	},
	voiceCoreContainer: {
		flex: 1,
		justifyContent: 'space-between',
		paddingVertical: spacing.sm,
	},
	waveformZone: {
		height: 70,
		justifyContent: 'center',
		alignItems: 'center',
		width: '100%',
	},
	subtitleContainer: {
		backgroundColor: 'rgba(17, 19, 34, 0.75)',
		borderWidth: 1,
		borderColor: '#1E2544',
		borderRadius: 12,
		padding: 12,
		marginHorizontal: spacing.lg,
		minHeight: 80,
		justifyContent: 'center',
	},
	userBubble: {
		marginBottom: 8,
	},
	userLabel: {
		fontSize: 8,
		fontWeight: '900',
		color: colors.accent,
		letterSpacing: 1,
		marginBottom: 2,
	},
	userText: {
		fontSize: 13,
		color: colors.textMuted,
		fontWeight: '600',
	},
	zoyaBubble: {
		borderTopWidth: 0.5,
		borderTopColor: '#1E2544',
		paddingTop: 8,
	},
	zoyaLabel: {
		fontSize: 8,
		fontWeight: '900',
		color: '#FF00AA',
		letterSpacing: 1,
		marginBottom: 2,
	},
	zoyaText: {
		fontSize: 13.5,
		color: colors.text,
		lineHeight: 18,
		fontWeight: '700',
	},
	voiceButtonsRow: {
		flexDirection: 'row',
		justifyContent: 'space-evenly',
		alignItems: 'center',
		width: '100%',
		paddingHorizontal: 20,
	},
	roundBtn: {
		width: 64,
		height: 64,
		borderRadius: 32,
		borderWidth: 1,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: 'rgba(28, 31, 56, 0.2)',
	},
	roundBtnText: {
		fontSize: 20,
	},
	roundBtnLabel: {
		fontSize: 7.5,
		color: colors.textMuted,
		fontWeight: '900',
		letterSpacing: 0.5,
		marginTop: 4,
		textAlign: 'center',
	},
	micMainBtn: {
		width: 84,
		height: 84,
		borderRadius: 42,
		backgroundColor: colors.accent,
		justifyContent: 'center',
		alignItems: 'center',
		borderWidth: 4,
		borderColor: '#07080F',
		shadowColor: colors.accent,
		shadowOffset: { width: 0, height: 0 },
		shadowOpacity: 0.6,
		shadowRadius: 10,
		elevation: 8,
	},
	micMainBtnListening: {
		backgroundColor: colors.success,
		shadowColor: colors.success,
	},
	micMainBtnSpeaking: {
		backgroundColor: '#FF00AA',
		shadowColor: '#FF00AA',
	},
	micMainBtnDisabled: {
		backgroundColor: colors.surfaceLight,
		shadowColor: 'transparent',
	},
	micMainIcon: {
		fontSize: 32,
		color: '#000',
	},
	simulatorPromptsCard: {
		backgroundColor: colors.surface,
		borderWidth: 1,
		borderColor: '#1E2544',
		borderRadius: 12,
		padding: 10,
		marginHorizontal: spacing.md,
		marginTop: 10,
	},
	promptsHeader: {
		fontSize: 8,
		fontWeight: '900',
		color: colors.textMuted,
		letterSpacing: 1.5,
		marginBottom: 8,
		textAlign: 'center',
	},
	keyboardRow: {
		flexDirection: 'row',
		gap: 6,
		marginBottom: 8,
	},
	keyboardInput: {
		flex: 1,
		height: 36,
		backgroundColor: colors.surfaceLight,
		borderRadius: 6,
		borderWidth: 1,
		borderColor: colors.border,
		color: colors.text,
		fontSize: 12,
		paddingHorizontal: 10,
	},
	keyboardSend: {
		paddingHorizontal: 14,
		backgroundColor: colors.accent,
		borderRadius: 6,
		alignItems: 'center',
		justifyContent: 'center',
	},
	keyboardSendTxt: {
		color: '#000000',
		fontSize: 10,
		fontWeight: '900',
	},
	promptScroll: {
		flexDirection: 'row',
	},
	promptBadge: {
		paddingVertical: 5,
		paddingHorizontal: 10,
		backgroundColor: colors.surfaceLight,
		borderRadius: 12,
		marginRight: 6,
		borderWidth: 0.5,
		borderColor: '#1E2544',
	},
	promptBadgeText: {
		fontSize: 10,
		fontWeight: '700',
		color: colors.accent,
	},
	tabNavbarDock: {
		flexDirection: 'row',
		height: 56,
		backgroundColor: '#111322',
		borderTopWidth: 1,
		borderTopColor: '#1E2544',
		justifyContent: 'space-evenly',
		alignItems: 'center',
	},
	navbarBtn: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		height: '100%',
	},
	navbarBtnActive: {
		backgroundColor: 'rgba(0, 245, 255, 0.03)',
	},
	navbarIcon: {
		fontSize: 18,
		opacity: 0.5,
	},
	navbarIconActive: {
		opacity: 1,
	},
	navbarLabel: {
		fontSize: 8,
		fontWeight: '900',
		color: colors.textMuted,
		marginTop: 2,
		letterSpacing: 0.5,
	},
	navbarLabelActive: {
		color: colors.accent,
	},
});
