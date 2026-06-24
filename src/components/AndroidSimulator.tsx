import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Switch } from 'react-native';
import { useZoya } from '../utils/zoyaStore';
import { colors, spacing } from '../theme';

export default function AndroidSimulator() {
	const zoya = useZoya();
	const [activeSubTab, setActiveSubTab] = useState<'launcher' | 'messages' | 'background'>('launcher');
	const [manualReplyText, setManualReplyText] = useState('');
	const [replyTargetId, setReplyTargetId] = useState<string | null>(null);

	// Apps list configuration
	const systemApps = [
		{ name: 'WhatsApp', icon: '💬', package: 'com.whatsapp' },
		{ name: 'Instagram', icon: '📸', package: 'com.instagram.android' },
		{ name: 'Facebook', icon: '👥', package: 'com.facebook.katana' },
		{ name: 'Messenger', icon: '⚡', package: 'com.facebook.orca' },
		{ name: 'Telegram', icon: '✈️', package: 'org.telegram.messenger' },
		{ name: 'YouTube', icon: '📺', package: 'com.google.android.youtube' },
		{ name: 'Chrome', icon: '🌐', package: 'com.android.chrome' },
		{ name: 'Camera', icon: '📷', package: 'com.android.camera' },
		{ name: 'Gallery', icon: '🖼️', package: 'com.android.gallery3d' },
		{ name: 'Settings', icon: '⚙️', package: 'com.android.settings' },
		{ name: 'Calculator', icon: '🧮', package: 'com.android.calculator2' },
		{ name: 'CapCut', icon: '🎬', package: 'com.lemon.lvoverseas' },
	];

	const handleLaunchApp = (appName: string, pkgName: string) => {
		zoya.setZoyaState('executing');
		
		// Create a temporary log for tool call
		zoya.processUserInput(`Open ${appName}`);
	};

	const handleSendReply = (notifId: string, sender: string) => {
		const textToSend = manualReplyText.trim() || "I'm on my way!";
		zoya.replyToNotification(notifId, textToSend);
		
		// Speak confirmation
		zoya.processUserInput(`Reply '${textToSend}' to ${sender}`);
		
		setManualReplyText('');
		setReplyTargetId(null);
	};

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Text style={styles.title}>Android Integration</Text>
				<Text style={styles.subtitle}>System Level Automation Deck</Text>
			</View>

			{/* Sub tabs */}
			<View style={styles.tabContainer}>
				<Pressable
					style={[styles.tabButton, activeSubTab === 'launcher' && styles.activeTabButton]}
					onPress={() => setActiveSubTab('launcher')}
				>
					<Text style={[styles.tabLabel, activeSubTab === 'launcher' && styles.activeTabLabel]}>
						APP ROUTER
					</Text>
				</Pressable>
				<Pressable
					style={[styles.tabButton, activeSubTab === 'messages' && styles.activeTabButton]}
					onPress={() => setActiveSubTab('messages')}
				>
					<Text style={[styles.tabLabel, activeSubTab === 'messages' && styles.activeTabLabel]}>
						MESSAGING DM
					</Text>
				</Pressable>
				<Pressable
					style={[styles.tabButton, activeSubTab === 'background' && styles.activeTabButton]}
					onPress={() => setActiveSubTab('background')}
				>
					<Text style={[styles.tabLabel, activeSubTab === 'background' && styles.activeTabLabel]}>
						BACKGROUND MODE
					</Text>
				</Pressable>
			</View>

			<ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 30 }}>
				{/* 1. APP LAUNCHER TAB */}
				{activeSubTab === 'launcher' && (
					<View style={styles.section}>
						<View style={styles.card}>
							<Text style={styles.cardLabel}>SIMULATED SYSTEM APPLICATION ROUTES</Text>
							<Text style={styles.descText}>
								Tap any app below to dispatch a simulated Android Intent. Ask Zoya verbally: "Zoya, open YouTube."
							</Text>

							<View style={styles.appsGrid}>
								{systemApps.map((app) => (
									<Pressable
										key={app.name}
										style={styles.appCard}
										onPress={() => handleLaunchApp(app.name, app.package)}
									>
										<Text style={styles.appIcon}>{app.icon}</Text>
										<Text style={styles.appName}>{app.name}</Text>
										<Text style={styles.appPackage} numberOfLines={1}>{app.package}</Text>
									</Pressable>
								))}
							</View>
						</View>

						{/* Recent Tool Call Logs */}
						<View style={styles.card}>
							<Text style={styles.cardLabel}>TOOL EXECUTION HISTORIAN</Text>
							{zoya.toolLogs.length === 0 ? (
								<Text style={styles.emptyText}>No automation intents logged in this session.</Text>
							) : (
								zoya.toolLogs.map((log) => (
									<View key={log.id} style={styles.logItem}>
										<View style={styles.logHeader}>
											<Text style={styles.logName}>⚙️ {log.name}()</Text>
											<Text style={styles.logTime}>{log.timestamp}</Text>
										</View>
										<Text style={styles.logArgs}>ARGS: {JSON.stringify(log.args)}</Text>
										<Text style={styles.logResp}>{log.responseMessage}</Text>
									</View>
								))
							)}
						</View>
					</View>
				)}

				{/* 2. MESSAGING DM & NOTIFICATIONS TAB */}
				{activeSubTab === 'messages' && (
					<View style={styles.section}>
						<View style={styles.card}>
							<Text style={styles.cardLabel}>ACTIVE CHAT NOTIFICATION INBOX</Text>
							<Text style={styles.descText}>
								Zoya intercepts notifications from key messaging apps, letting you draft replies with vocal confirmation.
							</Text>

							{zoya.notifications.map((notif) => (
								<View key={notif.id} style={styles.notifCard}>
									<View style={styles.notifHeader}>
										<View style={styles.row}>
											<Text style={styles.notifAppBadg}>{notif.app}</Text>
											<Text style={styles.notifSender}>{notif.sender}</Text>
										</View>
										<Text style={styles.notifTime}>{notif.receivedAt}</Text>
									</View>
									<Text style={styles.notifText}>{notif.text}</Text>

									{notif.status === 'unread' && replyTargetId !== notif.id && (
										<Pressable
											style={styles.replyButton}
											onPress={() => {
												setReplyTargetId(notif.id);
												setManualReplyText('');
											}}
										>
											<Text style={styles.replyButtonText}>DRAFT REPLY</Text>
										</Pressable>
									)}

									{notif.status === 'replied' && (
										<View style={styles.repliedBadge}>
											<Text style={styles.repliedText}>✓ SENT SECURELY via {notif.app}</Text>
										</View>
									)}

									{replyTargetId === notif.id && (
										<View style={styles.replyForm}>
											<TextInput
												style={styles.replyInput}
												value={manualReplyText}
												onChangeText={setManualReplyText}
												placeholder="Type message reply draft..."
												placeholderTextColor={colors.textMuted}
											/>
											<View style={styles.row}>
												<Pressable
													style={[styles.formActionBtn, { backgroundColor: colors.success }]}
													onPress={() => handleSendReply(notif.id, notif.sender)}
												>
													<Text style={styles.formActionBtnTxt}>CONFIRM & SEND</Text>
												</Pressable>
												<Pressable
													style={[styles.formActionBtn, { backgroundColor: colors.surface }]}
													onPress={() => setReplyTargetId(null)}
												>
													<Text style={[styles.formActionBtnTxt, { color: colors.textMuted }]}>CANCEL</Text>
												</Pressable>
											</View>
										</View>
									)}
								</View>
							))}

							{/* Simulated incoming trigger button */}
							<Pressable
								style={styles.simulateNotifBtn}
								onPress={() => zoya.addNotification('Joy', "Where are those thumb designs?", 'WhatsApp')}
							>
								<Text style={styles.simulateNotifTxt}>SIMULATE INCOMING WHATSAPP DM</Text>
							</Pressable>
						</View>
					</View>
				)}

				{/* 3. BACKGROUND ASSISTANT PANEL */}
				{activeSubTab === 'background' && (
					<View style={styles.section}>
						<View style={styles.card}>
							<Text style={styles.cardLabel}>BACKGROUND LISTENING SERVICE (FOREGROUND DAEMON)</Text>
							<Text style={styles.descText}>
								Enable background listening to trigger Zoya wake-words even when the application is minimized or the screen is off.
							</Text>

							{/* Service Toggle */}
							<View style={styles.settingRow}>
								<View style={{ flex: 1, marginRight: 10 }}>
									<Text style={styles.settingTitle}>Persistent Foreground Daemon</Text>
									<Text style={styles.settingDesc}>
										Keep notification bar icon active to bypass Android OS aggressive sleep triggers.
									</Text>
								</View>
								<Switch
									value={zoya.backgroundMode}
									onValueChange={(val) => {
										zoya.setBackgroundMode(val);
										if (val) zoya.triggerWakeWord();
									}}
									thumbColor={zoya.backgroundMode ? colors.accent : colors.textMuted}
									trackColor={{ false: '#1E2544', true: colors.accentGlow }}
								/>
							</View>

							{/* Wake word toggle */}
							<View style={styles.settingRow}>
								<View style={{ flex: 1, marginRight: 10 }}>
									<Text style={styles.settingTitle}>Continuous Conversation Loop</Text>
									<Text style={styles.settingDesc}>
										Zoya re-activates mic immediately after speaking for conversational flow.
									</Text>
								</View>
								<Switch
									value={zoya.continuousListening}
									onValueChange={zoya.setContinuousListening}
									thumbColor={zoya.continuousListening ? colors.accent : colors.textMuted}
									trackColor={{ false: '#1E2544', true: colors.accentGlow }}
								/>
							</View>

							{/* Wake Word Activation */}
							<View style={styles.wakeWordCard}>
								<Text style={styles.wakeHeader}>REGISTERED VIRTUAL WAKE-WORDS</Text>
								<View style={styles.wordsRow}>
									<Text style={styles.wordBadge}>"Hey Zoya"</Text>
									<Text style={styles.wordBadge}>"Zoya"</Text>
									<Text style={styles.wordBadge}>"Hello Zoya"</Text>
								</View>
								<Text style={styles.wakeHint}>
									Say any of these while background mode is active to bring Zoya to primary attention.
								</Text>
							</View>
						</View>
					</View>
				)}
			</ScrollView>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: colors.background,
	},
	header: {
		paddingHorizontal: spacing.lg,
		paddingTop: spacing.md,
		paddingBottom: spacing.sm,
	},
	title: {
		fontSize: 22,
		fontWeight: '900',
		color: colors.text,
		letterSpacing: 1.5,
		fontFamily: 'System',
	},
	subtitle: {
		fontSize: 11,
		color: colors.accent,
		fontWeight: '700',
		letterSpacing: 2,
		textTransform: 'uppercase',
		marginTop: 2,
		fontFamily: 'System',
	},
	tabContainer: {
		flexDirection: 'row',
		paddingHorizontal: spacing.md,
		gap: 6,
		marginVertical: spacing.sm,
	},
	tabButton: {
		flex: 1,
		paddingVertical: 8,
		backgroundColor: colors.surface,
		borderRadius: 8,
		alignItems: 'center',
		justifyContent: 'center',
		borderWidth: 1,
		borderColor: '#1E2544',
	},
	activeTabButton: {
		borderColor: colors.accent,
		backgroundColor: 'rgba(0, 245, 255, 0.08)',
	},
	tabLabel: {
		fontSize: 9,
		color: colors.textMuted,
		fontWeight: '800',
		letterSpacing: 1,
	},
	activeTabLabel: {
		color: colors.accent,
	},
	scroll: {
		flex: 1,
		paddingHorizontal: spacing.md,
	},
	section: {
		gap: 12,
	},
	card: {
		backgroundColor: colors.surface,
		borderRadius: 12,
		padding: spacing.md,
		borderWidth: 1,
		borderColor: '#1E2544',
	},
	cardLabel: {
		fontSize: 10,
		fontWeight: '900',
		color: colors.textMuted,
		letterSpacing: 2,
		marginBottom: 10,
	},
	descText: {
		fontSize: 11.5,
		color: colors.textMuted,
		lineHeight: 16,
		marginBottom: 14,
	},
	appsGrid: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 8,
	},
	appCard: {
		width: '31%',
		backgroundColor: colors.surfaceLight,
		borderWidth: 1,
		borderColor: colors.border,
		padding: 10,
		borderRadius: 10,
		alignItems: 'center',
	},
	appIcon: {
		fontSize: 22,
		marginBottom: 4,
	},
	appName: {
		fontSize: 11,
		fontWeight: '800',
		color: colors.text,
	},
	appPackage: {
		fontSize: 7.5,
		color: colors.textMuted,
		marginTop: 2,
	},
	emptyText: {
		fontSize: 12,
		color: colors.textMuted,
		textAlign: 'center',
		marginVertical: 12,
		fontStyle: 'italic',
	},
	logItem: {
		backgroundColor: colors.surfaceLight,
		padding: 10,
		borderRadius: 8,
		borderWidth: 1,
		borderColor: '#1E2544',
		marginBottom: 8,
	},
	logHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	logName: {
		fontSize: 12,
		fontWeight: 'bold',
		color: colors.accent,
	},
	logTime: {
		fontSize: 9,
		color: colors.textMuted,
	},
	logArgs: {
		fontSize: 9,
		fontFamily: 'System',
		color: colors.textMuted,
		marginTop: 4,
	},
	logResp: {
		fontSize: 10.5,
		color: colors.success,
		marginTop: 4,
	},
	notifCard: {
		backgroundColor: colors.surfaceLight,
		padding: 12,
		borderRadius: 10,
		borderWidth: 1,
		borderColor: colors.border,
		marginBottom: 10,
	},
	notifHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 6,
	},
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 6,
	},
	notifAppBadg: {
		fontSize: 8,
		fontWeight: '900',
		backgroundColor: colors.accentGlow,
		color: colors.accent,
		paddingHorizontal: 5,
		paddingVertical: 1,
		borderRadius: 4,
	},
	notifSender: {
		fontSize: 12,
		fontWeight: '800',
		color: colors.text,
	},
	notifTime: {
		fontSize: 9.5,
		color: colors.textMuted,
	},
	notifText: {
		fontSize: 12,
		color: colors.text,
		lineHeight: 16,
	},
	replyButton: {
		alignSelf: 'flex-start',
		marginTop: 10,
		paddingVertical: 5,
		paddingHorizontal: 12,
		backgroundColor: colors.surface,
		borderRadius: 6,
		borderWidth: 1,
		borderColor: colors.accent,
	},
	replyButtonText: {
		fontSize: 9,
		fontWeight: '900',
		color: colors.accent,
		letterSpacing: 1,
	},
	repliedBadge: {
		alignSelf: 'flex-start',
		marginTop: 10,
		paddingVertical: 4,
		paddingHorizontal: 10,
		backgroundColor: 'rgba(0,255,135,0.06)',
		borderRadius: 6,
		borderWidth: 1,
		borderColor: colors.success,
	},
	repliedText: {
		fontSize: 9,
		fontWeight: '800',
		color: colors.success,
	},
	replyForm: {
		marginTop: 10,
		paddingTop: 10,
		borderTopWidth: 1,
		borderTopColor: '#1E2544',
	},
	replyInput: {
		height: 36,
		backgroundColor: colors.surface,
		borderRadius: 6,
		borderColor: colors.border,
		borderWidth: 1,
		color: colors.text,
		fontSize: 12,
		paddingHorizontal: 10,
		marginBottom: 8,
	},
	formActionBtn: {
		paddingVertical: 6,
		paddingHorizontal: 14,
		borderRadius: 6,
		justifyContent: 'center',
		alignItems: 'center',
	},
	formActionBtnTxt: {
		fontSize: 10,
		fontWeight: '900',
		color: '#000',
	},
	simulateNotifBtn: {
		height: 36,
		backgroundColor: colors.surfaceLight,
		borderRadius: 8,
		borderWidth: 1,
		borderStyle: 'dashed',
		borderColor: colors.accent,
		alignItems: 'center',
		justifyContent: 'center',
		marginTop: 8,
	},
	simulateNotifTxt: {
		color: colors.accent,
		fontSize: 10,
		fontWeight: '800',
		letterSpacing: 0.5,
	},
	settingRow: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingVertical: 12,
		borderBottomWidth: 1,
		borderBottomColor: '#1E2544',
	},
	settingTitle: {
		fontSize: 13,
		fontWeight: 'bold',
		color: colors.text,
	},
	settingDesc: {
		fontSize: 10.5,
		color: colors.textMuted,
		marginTop: 2,
		lineHeight: 14,
	},
	wakeWordCard: {
		marginTop: 14,
		backgroundColor: 'rgba(0, 245, 255, 0.03)',
		borderRadius: 10,
		borderWidth: 1,
		borderColor: 'rgba(0, 245, 255, 0.15)',
		padding: 12,
	},
	wakeHeader: {
		fontSize: 9,
		fontWeight: '900',
		color: colors.accent,
		letterSpacing: 1.5,
		marginBottom: 8,
	},
	wordsRow: {
		flexDirection: 'row',
		gap: 6,
		marginBottom: 8,
	},
	wordBadge: {
		fontSize: 10,
		fontWeight: '800',
		color: '#000',
		backgroundColor: colors.accent,
		paddingHorizontal: 8,
		paddingVertical: 3,
		borderRadius: 6,
	},
	wakeHint: {
		fontSize: 10,
		color: colors.textMuted,
		lineHeight: 14,
		fontStyle: 'italic',
	},
});
