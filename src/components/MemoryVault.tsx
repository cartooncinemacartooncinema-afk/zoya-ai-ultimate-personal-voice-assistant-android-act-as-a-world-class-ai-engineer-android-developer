import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, FlatList } from 'react-native';
import { useZoya, Friend, Routine, Reminder, Task, Note } from '../utils/zoyaStore';
import { colors, spacing } from '../theme';

export default function MemoryVault() {
	const zoya = useZoya();
	const [activeTab, setActiveTab] = useState<'profile' | 'reminders' | 'tasks' | 'notes'>('profile');

	// Temporary inputs
	const [newName, setNewName] = useState(zoya.userName);
	const [friendName, setFriendName] = useState('');
	const [friendRelation, setFriendRelation] = useState('');
	const [reminderText, setReminderText] = useState('');
	const [reminderTime, setReminderTime] = useState('');
	const [taskText, setTaskText] = useState('');
	const [taskCategory, setTaskCategory] = useState('General');
	const [noteTitle, setNoteTitle] = useState('');
	const [noteContent, setNoteContent] = useState('');

	const handleSaveName = () => {
		if (newName.trim()) {
			zoya.setUserName(newName.trim());
		}
	};

	const handleAddFriend = () => {
		if (friendName.trim() && friendRelation.trim()) {
			zoya.addFriend(friendName.trim(), friendRelation.trim());
			setFriendName('');
			setFriendRelation('');
		}
	};

	const handleAddReminder = () => {
		if (reminderText.trim() && reminderTime.trim()) {
			zoya.addReminder(reminderText.trim(), reminderTime.trim());
			setReminderText('');
			setReminderTime('');
		}
	};

	const handleAddTask = () => {
		if (taskText.trim()) {
			zoya.addTask(taskText.trim(), taskCategory);
			setTaskText('');
		}
	};

	const handleAddNote = () => {
		if (noteTitle.trim() && noteContent.trim()) {
			zoya.addNote(noteTitle.trim(), noteContent.trim());
			setNoteTitle('');
			setNoteContent('');
		}
	};

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Text style={styles.title}>Memory Vault</Text>
				<Text style={styles.subtitle}>Persistent Cognitive Data Banks</Text>
			</View>

			{/* Sub-Tabs */}
			<View style={styles.tabContainer}>
				{([
					{ id: 'profile', label: 'User Profile' },
					{ id: 'reminders', label: 'Reminders' },
					{ id: 'tasks', label: 'Tasks' },
					{ id: 'notes', label: 'Notes / Facts' },
				] as const).map(tab => (
					<Pressable
						key={tab.id}
						style={[styles.tabButton, activeTab === tab.id && styles.activeTabButton]}
						onPress={() => setActiveTab(tab.id)}
					>
						<Text style={[styles.tabLabel, activeTab === tab.id && styles.activeTabLabel]}>
							{tab.label}
						</Text>
					</Pressable>
				))}
			</View>

			<ScrollView style={styles.contentScroll} contentContainerStyle={{ paddingBottom: 30 }}>
				{/* 1. USER PROFILE TAB */}
				{activeTab === 'profile' && (
					<View style={styles.section}>
						{/* User Name Config */}
						<View style={styles.card}>
							<Text style={styles.cardLabel}>COGNITIVE IDENTIFIER (USER NAME)</Text>
							<View style={styles.row}>
								<TextInput
									style={styles.input}
									value={newName}
									onChangeText={setNewName}
									placeholder="Enter your name"
									placeholderTextColor={colors.textMuted}
								/>
								<Pressable style={styles.buttonInline} onPress={handleSaveName}>
									<Text style={styles.buttonInlineText}>SAVE</Text>
								</Pressable>
							</View>
							<Text style={styles.hintText}>Zoya addresses you using this credential.</Text>
						</View>

						{/* Friends & Key Relations */}
						<View style={styles.card}>
							<Text style={styles.cardLabel}>KEY CONTACTS & FRIENDS LIST</Text>
							
							{zoya.friends.length === 0 ? (
								<Text style={styles.emptyText}>No registered relationship contacts.</Text>
							) : (
								zoya.friends.map((friend, i) => (
									<View key={i} style={styles.listItem}>
										<View>
											<Text style={styles.listTextName}>{friend.name}</Text>
											<Text style={styles.listTextMeta}>{friend.relation}</Text>
										</View>
										<Pressable onPress={() => zoya.removeFriend(friend.name)}>
											<Text style={styles.deleteText}>REMOVE</Text>
										</Pressable>
									</View>
								))
							)}

							{/* Add Friend Form */}
							<View style={styles.addForm}>
								<Text style={styles.formTitle}>REGISTER RELATIONSHIP</Text>
								<TextInput
									style={styles.inputSmall}
									value={friendName}
									onChangeText={setFriendName}
									placeholder="Contact Name (e.g. Joy)"
									placeholderTextColor={colors.textMuted}
								/>
								<TextInput
									style={styles.inputSmall}
									value={friendRelation}
									onChangeText={setFriendRelation}
									placeholder="Relationship (e.g. Best Friend)"
									placeholderTextColor={colors.textMuted}
								/>
								<Pressable style={styles.buttonFull} onPress={handleAddFriend}>
									<Text style={styles.buttonFullText}>ADD TO MEMORY</Text>
								</Pressable>
							</View>
						</View>

						{/* Daily Routines */}
						<View style={styles.card}>
							<Text style={styles.cardLabel}>DAILY SYSTEM ROUTINES</Text>
							{zoya.routines.map((routine) => (
								<Pressable
									key={routine.id}
									style={styles.routineRow}
									onPress={() => zoya.toggleRoutine(routine.id)}
								>
									<View>
										<Text style={[styles.routineTitle, !routine.active && styles.crossedText]}>
											{routine.title}
										</Text>
										<Text style={styles.routineTime}>{routine.time}</Text>
									</View>
									<View style={[styles.badge, { backgroundColor: routine.active ? colors.accentGlow : 'rgba(75,85,99,0.2)' }]}>
										<Text style={[styles.badgeText, { color: routine.active ? colors.accent : colors.textMuted }]}>
											{routine.active ? 'ACTIVE' : 'MUTED'}
										</Text>
									</View>
								</Pressable>
							))}
						</View>
					</View>
				)}

				{/* 2. REMINDERS TAB */}
				{activeTab === 'reminders' && (
					<View style={styles.section}>
						<View style={styles.card}>
							<Text style={styles.cardLabel}>ACTIVE VOICE REMINDERS</Text>
							{zoya.reminders.length === 0 ? (
								<Text style={styles.emptyText}>No reminders set. Ask Zoya: "Remind me to..."</Text>
							) : (
								zoya.reminders.map((reminder) => (
									<View key={reminder.id} style={styles.listItem}>
										<View style={{ flex: 1, marginRight: 10 }}>
											<Text style={[styles.listTextName, reminder.completed && styles.crossedText]}>
												{reminder.text}
											</Text>
											<Text style={styles.listTextMeta}>{reminder.time}</Text>
										</View>
										<View style={styles.rowGap}>
											<Pressable onPress={() => zoya.removeReminder(reminder.id)}>
												<Text style={styles.deleteText}>DELETE</Text>
											</Pressable>
										</View>
									</View>
								))
							)}

							<View style={styles.addForm}>
								<Text style={styles.formTitle}>SCHEDULE NEW REMINDER</Text>
								<TextInput
									style={styles.inputSmall}
									value={reminderText}
									onChangeText={setReminderText}
									placeholder="Task to remember..."
									placeholderTextColor={colors.textMuted}
								/>
								<TextInput
									style={styles.inputSmall}
									value={reminderTime}
									onChangeText={setReminderTime}
									placeholder="Time / Date (e.g. Tomorrow 8:00 AM)"
									placeholderTextColor={colors.textMuted}
								/>
								<Pressable style={styles.buttonFull} onPress={handleAddReminder}>
									<Text style={styles.buttonFullText}>SET ALARM ENTRY</Text>
								</Pressable>
							</View>
						</View>
					</View>
				)}

				{/* 3. TASKS TAB */}
				{activeTab === 'tasks' && (
					<View style={styles.section}>
						<View style={styles.card}>
							<Text style={styles.cardLabel}>TASK MANAGER</Text>
							{zoya.tasks.length === 0 ? (
								<Text style={styles.emptyText}>Zero tasks found.</Text>
							) : (
								zoya.tasks.map((task) => (
									<Pressable
										key={task.id}
										style={styles.routineRow}
										onPress={() => zoya.toggleTask(task.id)}
									>
										<View style={{ flex: 1, marginRight: 10 }}>
											<Text style={[styles.routineTitle, task.completed && styles.crossedText]}>
												{task.text}
											</Text>
											<Text style={styles.routineTime}>{task.category}</Text>
										</View>
										<View style={[styles.checkbox, task.completed && styles.checkboxChecked]}>
											{task.completed && <Text style={styles.checkboxTick}>✓</Text>}
										</View>
									</Pressable>
								))
							)}

							<View style={styles.addForm}>
								<Text style={styles.formTitle}>APPEND NEW TASK</Text>
								<TextInput
									style={styles.inputSmall}
									value={taskText}
									onChangeText={setTaskText}
									placeholder="Task details..."
									placeholderTextColor={colors.textMuted}
								/>
								<View style={styles.chipRow}>
									{['General', 'Creative Studio', 'Design', 'Android System'].map(cat => (
										<Pressable
											key={cat}
											style={[styles.chip, taskCategory === cat && styles.chipActive]}
											onPress={() => setTaskCategory(cat)}
										>
											<Text style={[styles.chipText, taskCategory === cat && styles.chipTextActive]}>
												{cat}
											</Text>
										</Pressable>
									))}
								</View>
								<Pressable style={styles.buttonFull} onPress={handleAddTask}>
									<Text style={styles.buttonFullText}>ADD TASK</Text>
								</Pressable>
							</View>
						</View>
					</View>
				)}

				{/* 4. NOTES / FACTS TAB */}
				{activeTab === 'notes' && (
					<View style={styles.section}>
						<View style={styles.card}>
							<Text style={styles.cardLabel}>PERSISTENT NOTES & AI MEMORIZED FACTS</Text>
							{zoya.notes.length === 0 ? (
								<Text style={styles.emptyText}>No notes or memories recorded yet.</Text>
							) : (
								zoya.notes.map((note) => (
									<View key={note.id} style={styles.noteCard}>
										<View style={styles.noteHeader}>
											<Text style={styles.noteTitleText}>{note.title}</Text>
											<Pressable onPress={() => zoya.removeNote(note.id)}>
												<Text style={styles.deleteText}>ERASE</Text>
											</Pressable>
										</View>
										<Text style={styles.noteContentText}>{note.content}</Text>
										<Text style={styles.noteDateText}>{note.date}</Text>
									</View>
								))
							)}

							<View style={styles.addForm}>
								<Text style={styles.formTitle}>MEMORIZE MANUAL COGNITION NOTE</Text>
								<TextInput
									style={styles.inputSmall}
									value={noteTitle}
									onChangeText={setNoteTitle}
									placeholder="Title (e.g. Favorite Anime)"
									placeholderTextColor={colors.textMuted}
								/>
								<TextInput
									style={[styles.inputSmall, { height: 60, textAlignVertical: 'top' }]}
									value={noteContent}
									onChangeText={setNoteContent}
									placeholder="Fact details or content to remember..."
									placeholderTextColor={colors.textMuted}
									multiline
								/>
								<Pressable style={styles.buttonFull} onPress={handleAddNote}>
									<Text style={styles.buttonFullText}>COMMIT MEMORY</Text>
								</Pressable>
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
		fontSize: 10,
		color: colors.textMuted,
		fontWeight: '700',
		textAlign: 'center',
	},
	activeTabLabel: {
		color: colors.accent,
	},
	contentScroll: {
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
	row: {
		flexDirection: 'row',
		gap: 8,
	},
	rowGap: {
		flexDirection: 'row',
		gap: 10,
		alignItems: 'center',
	},
	input: {
		flex: 1,
		height: 40,
		backgroundColor: colors.surfaceLight,
		borderRadius: 8,
		borderColor: colors.border,
		borderWidth: 1,
		paddingHorizontal: 12,
		color: colors.text,
		fontSize: 14,
	},
	inputSmall: {
		height: 38,
		backgroundColor: colors.surfaceLight,
		borderRadius: 8,
		borderColor: colors.border,
		borderWidth: 1,
		paddingHorizontal: 12,
		color: colors.text,
		fontSize: 13,
		marginBottom: 8,
	},
	buttonInline: {
		paddingHorizontal: 16,
		backgroundColor: colors.accent,
		borderRadius: 8,
		alignItems: 'center',
		justifyContent: 'center',
	},
	buttonInlineText: {
		color: '#000',
		fontSize: 12,
		fontWeight: '800',
	},
	hintText: {
		fontSize: 10,
		color: colors.textMuted,
		marginTop: 6,
		fontStyle: 'italic',
	},
	emptyText: {
		fontSize: 12,
		color: colors.textMuted,
		textAlign: 'center',
		marginVertical: 12,
		fontStyle: 'italic',
	},
	listItem: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingVertical: 8,
		borderBottomWidth: 1,
		borderBottomColor: '#1E2544',
	},
	listTextName: {
		fontSize: 14,
		fontWeight: '700',
		color: colors.text,
	},
	listTextMeta: {
		fontSize: 11,
		color: colors.accent,
		marginTop: 1,
	},
	deleteText: {
		fontSize: 10,
		color: colors.danger,
		fontWeight: '800',
		letterSpacing: 1,
	},
	addForm: {
		marginTop: 14,
		paddingTop: 12,
		borderTopWidth: 1,
		borderTopColor: '#1E2544',
	},
	formTitle: {
		fontSize: 9,
		fontWeight: '900',
		color: colors.accent,
		letterSpacing: 1.5,
		marginBottom: 8,
	},
	buttonFull: {
		height: 36,
		backgroundColor: colors.surfaceLight,
		borderRadius: 8,
		borderWidth: 1,
		borderColor: colors.accent,
		alignItems: 'center',
		justifyContent: 'center',
		marginTop: 4,
	},
	buttonFullText: {
		color: colors.accent,
		fontSize: 11,
		fontWeight: '800',
		letterSpacing: 1,
	},
	routineRow: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingVertical: 10,
		borderBottomWidth: 1,
		borderBottomColor: '#1E2544',
	},
	routineTitle: {
		fontSize: 13,
		fontWeight: '600',
		color: colors.text,
	},
	routineTime: {
		fontSize: 11,
		color: colors.textMuted,
		marginTop: 2,
	},
	badge: {
		paddingVertical: 3,
		paddingHorizontal: 8,
		borderRadius: 10,
	},
	badgeText: {
		fontSize: 9,
		fontWeight: '800',
	},
	crossedText: {
		textDecorationLine: 'line-through',
		opacity: 0.5,
	},
	checkbox: {
		width: 18,
		height: 18,
		borderRadius: 4,
		borderWidth: 1.5,
		borderColor: colors.accent,
		alignItems: 'center',
		justifyContent: 'center',
	},
	checkboxChecked: {
		backgroundColor: colors.accent,
		borderColor: colors.accent,
	},
	checkboxTick: {
		color: '#000',
		fontSize: 10,
		fontWeight: 'bold',
	},
	chipRow: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 6,
		marginVertical: 6,
	},
	chip: {
		paddingVertical: 4,
		paddingHorizontal: 10,
		borderRadius: 12,
		backgroundColor: colors.surfaceLight,
		borderWidth: 1,
		borderColor: '#1E2544',
	},
	chipActive: {
		borderColor: colors.accent,
		backgroundColor: colors.accentGlow,
	},
	chipText: {
		fontSize: 10,
		color: colors.textMuted,
		fontWeight: '700',
	},
	chipTextActive: {
		color: colors.accent,
	},
	noteCard: {
		backgroundColor: colors.surfaceLight,
		padding: 10,
		borderRadius: 8,
		marginBottom: 8,
		borderLeftWidth: 3,
		borderLeftColor: colors.accentSecondary,
	},
	noteHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 4,
	},
	noteTitleText: {
		fontSize: 13,
		fontWeight: '800',
		color: colors.text,
	},
	noteContentText: {
		fontSize: 12,
		color: colors.textMuted,
		lineHeight: 16,
	},
	noteDateText: {
		fontSize: 9,
		color: colors.textMuted,
		marginTop: 6,
		textAlign: 'right',
		fontStyle: 'italic',
	},
});
