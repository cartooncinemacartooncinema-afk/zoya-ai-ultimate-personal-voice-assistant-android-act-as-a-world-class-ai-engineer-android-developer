import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Image } from 'react-native';
import { useZoya, CreativeProject } from '../utils/zoyaStore';
import { colors, spacing } from '../theme';

export default function CreativeAIStudio() {
	const zoya = useZoya();
	const [activeSubTab, setActiveSubTab] = useState<'anime' | 'thumbnail' | 'capcut'>('anime');

	// Inputs for custom creations
	const [animeTitle, setAnimeTitle] = useState('');
	const [characterName, setCharacterName] = useState('');
	const [animeStyle, setAnimeStyle] = useState('Shonen Mecha Cyberpunk');

	const [thumbTitle, setThumbTitle] = useState('');
	const [thumbGame, setThumbGame] = useState('');
	const [thumbStyle, setThumbStyle] = useState('Neon Flare');

	const handleCreateAnime = () => {
		if (animeTitle.trim()) {
			zoya.addCreativeProject('anime', animeTitle.trim(), {
				leadCharacter: characterName.trim() || 'Hero Solo',
				style: animeStyle,
				sceneCount: Math.floor(Math.random() * 5) + 3,
			});
			setAnimeTitle('');
			setCharacterName('');
		}
	};

	const handleCreateThumbnail = () => {
		if (thumbTitle.trim()) {
			zoya.addCreativeProject('thumbnail', `${thumbTitle.trim()} Thumbnail Idea`, {
				gameOrCategory: thumbGame.trim() || 'General Gaming',
				borderStyle: 'Electric Neon Cyan',
				glowPreset: thumbStyle,
				layers: ['Main Character render', 'Dynamic text background', 'Shattered glass overlay']
			});
			setThumbTitle('');
			setThumbGame('');
		}
	};

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Text style={styles.title}>Creative AI Studio</Text>
				<Text style={styles.subtitle}>Media Production Assist Engine</Text>
			</View>

			{/* Sub tabs */}
			<View style={styles.tabContainer}>
				<Pressable
					style={[styles.tabButton, activeSubTab === 'anime' && styles.activeTabButton]}
					onPress={() => setActiveSubTab('anime')}
				>
					<Text style={[styles.tabLabel, activeSubTab === 'anime' && styles.activeTabLabel]}>
						ANIME MAKER
					</Text>
				</Pressable>
				<Pressable
					style={[styles.tabButton, activeSubTab === 'thumbnail' && styles.activeTabButton]}
					onPress={() => setActiveSubTab('thumbnail')}
				>
					<Text style={[styles.tabLabel, activeSubTab === 'thumbnail' && styles.activeTabLabel]}>
						THUMBNAILS
					</Text>
				</Pressable>
				<Pressable
					style={[styles.tabButton, activeSubTab === 'capcut' && styles.activeTabButton]}
					onPress={() => setActiveSubTab('capcut')}
				>
					<Text style={[styles.tabLabel, activeSubTab === 'capcut' && styles.activeTabLabel]}>
						CAPCUT PLANNER
					</Text>
				</Pressable>
			</View>

			<ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 30 }}>
				{/* 1. ANIME CREATOR TAB */}
				{activeSubTab === 'anime' && (
					<View style={styles.section}>
						{/* Active Anime Projects */}
						<View style={styles.card}>
							<Text style={styles.cardLabel}>ACTIVE ANIME PROJECTS</Text>
							{zoya.creativeProjects.filter(p => p.type === 'anime').map((proj) => (
								<View key={proj.id} style={styles.projectCard}>
									<Text style={styles.projectTitle}>{proj.title}</Text>
									<Text style={styles.projectDesc}>{proj.description}</Text>
									
									<View style={styles.blueprintGrid}>
										<View style={styles.blueprintItem}>
											<Text style={styles.bpLabel}>LEAD CHARACTER</Text>
											<Text style={styles.bpVal}>{proj.details?.leadCharacter}</Text>
										</View>
										<View style={styles.blueprintItem}>
											<Text style={styles.bpLabel}>ART STYLE</Text>
											<Text style={styles.bpVal}>{proj.details?.style}</Text>
										</View>
										<View style={styles.blueprintItem}>
											<Text style={styles.bpLabel}>SCENE PLANNED</Text>
											<Text style={styles.bpVal}>{proj.details?.sceneCount} Scenes</Text>
										</View>
									</View>

									{/* Render Anime Scenes */}
									<View style={styles.scenesContainer}>
										<Text style={styles.sceneTitleHeader}>SCENE BREAKDOWNS (NEURAL GENERATED)</Text>
										<View style={styles.sceneRow}>
											<Text style={styles.sceneNum}>S1</Text>
											<Text style={styles.sceneText}>Establishes wide tracking shot of {proj.details?.leadCharacter} looking at neon sky.</Text>
										</View>
										<View style={styles.sceneRow}>
											<Text style={styles.sceneNum}>S2</Text>
											<Text style={styles.sceneText}>Rapid whip pan zoom: holographic billboard glitches. Character reacts.</Text>
										</View>
										<View style={styles.sceneRow}>
											<Text style={styles.sceneNum}>S3</Text>
											<Text style={styles.sceneText}>High contrast close-up action sequence. Extreme pacing transition.</Text>
										</View>
									</View>
								</View>
							))}

							{/* New Anime draft generator */}
							<View style={styles.addForm}>
								<Text style={styles.formTitle}>DRAFT NEW ANIME SCENARIO</Text>
								<TextInput
									style={styles.inputSmall}
									value={animeTitle}
									onChangeText={setAnimeTitle}
									placeholder="Anime Project Name (e.g. Pixel Rebellion)"
									placeholderTextColor={colors.textMuted}
								/>
								<TextInput
									style={styles.inputSmall}
									value={characterName}
									onChangeText={setCharacterName}
									placeholder="Lead Character Name (e.g. Ren)"
									placeholderTextColor={colors.textMuted}
								/>
								<TextInput
									style={styles.inputSmall}
									value={animeStyle}
									onChangeText={setAnimeStyle}
									placeholder="Anime Style (e.g. Retro Cyberpunk 80s)"
									placeholderTextColor={colors.textMuted}
								/>
								<Pressable style={styles.actionButton} onPress={handleCreateAnime}>
									<Text style={styles.actionButtonText}>GENERATE STORY BLUEPRINTS</Text>
								</Pressable>
							</View>
						</View>
					</View>
				)}

				{/* 2. THUMBNAIL CREATION TAB */}
				{activeSubTab === 'thumbnail' && (
					<View style={styles.section}>
						<View style={styles.card}>
							<Text style={styles.cardLabel}>THUMBNAIL CONCEPTS & RENDERS</Text>
							
							{/* Simulated thumb list */}
							{zoya.creativeProjects.filter(p => p.type === 'thumbnail').length === 0 ? (
								<Text style={styles.emptyText}>No thumbnails conceptualized. Try creating one!</Text>
							) : (
								zoya.creativeProjects.filter(p => p.type === 'thumbnail').map((proj) => (
									<View key={proj.id} style={styles.thumbnailCard}>
										<View style={styles.thumbnailPreview}>
											<Text style={styles.previewHeading}>{proj.details?.gameOrCategory}</Text>
											<Text style={styles.previewTitleText}>{proj.title}</Text>
											<View style={[styles.glowBorder, { borderColor: colors.accent }]} />
										</View>
										<View style={styles.thumbnailMeta}>
											<Text style={styles.metaLabel}>GLOW PRESET: <Text style={styles.metaVal}>{proj.details?.glowPreset}</Text></Text>
											<Text style={styles.metaLabel}>BORDER: <Text style={styles.metaVal}>{proj.details?.borderStyle}</Text></Text>
											<Text style={styles.layersHeader}>COMPOSITION LAYERS:</Text>
											{proj.details?.layers?.map((layer: string, i: number) => (
												<Text key={i} style={styles.layerText}>• Layer {i+1}: {layer}</Text>
											))}
										</View>
									</View>
								))
							)}

							<View style={styles.addForm}>
								<Text style={styles.formTitle}>DESIGN THUMBNAIL LAYOUT</Text>
								<TextInput
									style={styles.inputSmall}
									value={thumbTitle}
									onChangeText={setThumbTitle}
									placeholder="Main Title text (e.g. GOD MODE!)"
									placeholderTextColor={colors.textMuted}
								/>
								<TextInput
									style={styles.inputSmall}
									value={thumbGame}
									onChangeText={setThumbGame}
									placeholder="Category / Game Name (e.g. Valorant)"
									placeholderTextColor={colors.textMuted}
								/>
								<TextInput
									style={styles.inputSmall}
									value={thumbStyle}
									onChangeText={setThumbStyle}
									placeholder="Glow Flare Style (e.g. Cyan Eclipse)"
									placeholderTextColor={colors.textMuted}
								/>
								<Pressable style={styles.actionButton} onPress={handleCreateThumbnail}>
									<Text style={styles.actionButtonText}>DRAFT COMPOSITION LAYERS</Text>
								</Pressable>
							</View>
						</View>
					</View>
				)}

				{/* 3. CAPCUT PLANNER TAB */}
				{activeSubTab === 'capcut' && (
					<View style={styles.section}>
						{/* Timeline planner */}
						<View style={styles.card}>
							<Text style={styles.cardLabel}>CAPCUT TIMELINE PLANNER</Text>
							<Text style={styles.timelineDesc}>
								Zoya aligns your music beats with video cuts dynamically. Recommended editing sequence below:
							</Text>

							{/* Interactive Timeline Visual Representation */}
							<View style={styles.timelineTracks}>
								{/* Timing Scale */}
								<View style={styles.timelineScale}>
									<Text style={styles.scaleText}>0:00</Text>
									<Text style={styles.scaleText}>0:03</Text>
									<Text style={styles.scaleText}>0:06</Text>
									<Text style={styles.scaleText}>0:09</Text>
									<Text style={styles.scaleText}>0:12</Text>
									<Text style={styles.scaleText}>0:15</Text>
								</View>

								{/* Track 1: Music (Audio) */}
								<View style={styles.track}>
									<View style={styles.trackLabelBox}>
										<Text style={styles.trackLabel}>BGM</Text>
									</View>
									<View style={[styles.trackContent, { backgroundColor: colors.accentSecondaryGlow, borderColor: colors.accentSecondary }]}>
										<Text style={styles.trackContentText}>Lo-Fi Synthwave Beat (120 BPM)</Text>
										<View style={[styles.beatDropLine, { left: '20%' }]} />
										<View style={[styles.beatDropLine, { left: '40%' }]} />
										<View style={[styles.beatDropLine, { left: '60%' }]} />
										<View style={[styles.beatDropLine, { left: '80%' }]} />
									</View>
								</View>

								{/* Track 2: Video Clips */}
								<View style={styles.track}>
									<View style={styles.trackLabelBox}>
										<Text style={styles.trackLabel}>VIDEO</Text>
									</View>
									<ScrollView horizontal style={styles.trackScroll} showsHorizontalScrollIndicator={false}>
										<View style={styles.videoTrackContainer}>
											<View style={[styles.videoClip, { width: 60, backgroundColor: '#1E2544' }]}>
												<Text style={styles.clipText}>S1 Intro</Text>
												<Text style={styles.clipSub}>3.0s</Text>
											</View>
											<View style={[styles.videoClip, { width: 50, backgroundColor: colors.surfaceLight, borderColor: colors.accent }]}>
												<Text style={styles.clipText}>S2 Action</Text>
												<Text style={styles.clipSub}>2.5s</Text>
											</View>
											<View style={[styles.videoClip, { width: 70, backgroundColor: '#1E2544' }]}>
												<Text style={styles.clipText}>S3 Zoom</Text>
												<Text style={styles.clipSub}>3.5s</Text>
											</View>
											<View style={[styles.videoClip, { width: 80, backgroundColor: colors.surfaceLight, borderColor: colors.accent }]}>
												<Text style={styles.clipText}>S4 Climax</Text>
												<Text style={styles.clipSub}>4.0s</Text>
											</View>
										</View>
									</ScrollView>
								</View>

								{/* Track 3: Video FX overlays */}
								<View style={styles.track}>
									<View style={styles.trackLabelBox}>
										<Text style={styles.trackLabel}>FX</Text>
									</View>
									<View style={[styles.trackContent, { backgroundColor: colors.accentGlow, borderColor: colors.accent }]}>
										<Text style={styles.trackContentText}>Transition Glow preset [Speed Ramp V2]</Text>
									</View>
								</View>
							</View>

							{/* CapCut Suggestions Card */}
							<View style={styles.suggestionsBox}>
								<Text style={styles.suggestionsTitle}>ZOYA'S EDITING SUGGESTIONS:</Text>
								<Text style={styles.suggestionBullet}>
									• Apply <Text style={styles.highlightText}>Speed Ramping</Text> starting at 0:03 exactly when the synth beat kicks in.
								</Text>
								<Text style={styles.suggestionBullet}>
									• Use a 3D glass-shatter zoom transition between S2 and S3 for high aesthetic value.
								</Text>
								<Text style={styles.suggestionBullet}>
									• Add high-pass filters at 0:12 to isolate lead character's vocal climax overlay.
								</Text>
							</View>

							<Pressable
								style={styles.actionButton}
								onPress={() => zoya.addCreativeProject('video', 'CapCut Reels Timeline', { template: 'cyber-drop', duration: '12s' })}
							>
								<Text style={styles.actionButtonText}>EXPORT WORKFLOW TIMELINE INTENT</Text>
							</Pressable>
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
		color: colors.accentSecondary,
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
		borderColor: colors.accentSecondary,
		backgroundColor: 'rgba(180, 0, 255, 0.08)',
	},
	tabLabel: {
		fontSize: 9,
		color: colors.textMuted,
		fontWeight: '800',
		letterSpacing: 1,
	},
	activeTabLabel: {
		color: colors.accentSecondary,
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
	projectCard: {
		backgroundColor: colors.surfaceLight,
		padding: 14,
		borderRadius: 10,
		borderWidth: 1,
		borderColor: colors.border,
		marginBottom: 12,
	},
	projectTitle: {
		fontSize: 15,
		fontWeight: '800',
		color: colors.text,
	},
	projectDesc: {
		fontSize: 11,
		color: colors.textMuted,
		marginTop: 4,
		lineHeight: 15,
	},
	blueprintGrid: {
		flexDirection: 'row',
		gap: 8,
		marginTop: 10,
		paddingTop: 10,
		borderTopWidth: 1,
		borderTopColor: '#1E2544',
	},
	blueprintItem: {
		flex: 1,
		backgroundColor: 'rgba(255,255,255,0.03)',
		padding: 6,
		borderRadius: 6,
		alignItems: 'center',
	},
	bpLabel: {
		fontSize: 7,
		fontWeight: '800',
		color: colors.accent,
		letterSpacing: 0.5,
	},
	bpVal: {
		fontSize: 10,
		fontWeight: '700',
		color: colors.text,
		marginTop: 2,
		textAlign: 'center',
	},
	scenesContainer: {
		marginTop: 12,
		backgroundColor: 'rgba(180,0,255,0.04)',
		padding: 10,
		borderRadius: 8,
		borderWidth: 1,
		borderColor: 'rgba(180,0,255,0.15)',
	},
	sceneTitleHeader: {
		fontSize: 8,
		fontWeight: '900',
		color: colors.accentSecondary,
		letterSpacing: 1,
		marginBottom: 6,
	},
	sceneRow: {
		flexDirection: 'row',
		gap: 8,
		marginBottom: 6,
	},
	sceneNum: {
		fontSize: 10,
		fontWeight: '800',
		color: colors.accent,
		backgroundColor: colors.surface,
		paddingHorizontal: 4,
		borderRadius: 4,
		height: 16,
		textAlign: 'center',
	},
	sceneText: {
		flex: 1,
		fontSize: 10.5,
		color: colors.textMuted,
		lineHeight: 14,
	},
	addForm: {
		marginTop: 10,
		paddingTop: 12,
		borderTopWidth: 1,
		borderTopColor: '#1E2544',
	},
	formTitle: {
		fontSize: 9,
		fontWeight: '900',
		color: colors.accentSecondary,
		letterSpacing: 1.5,
		marginBottom: 8,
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
	actionButton: {
		height: 38,
		backgroundColor: colors.accentSecondary,
		borderRadius: 8,
		alignItems: 'center',
		justifyContent: 'center',
		marginTop: 4,
	},
	actionButtonText: {
		color: '#FFFFFF',
		fontSize: 11,
		fontWeight: '900',
		letterSpacing: 1.5,
	},
	emptyText: {
		fontSize: 12,
		color: colors.textMuted,
		textAlign: 'center',
		marginVertical: 12,
		fontStyle: 'italic',
	},
	thumbnailCard: {
		backgroundColor: colors.surfaceLight,
		borderRadius: 10,
		borderWidth: 1,
		borderColor: '#1E2544',
		overflow: 'hidden',
		marginBottom: 12,
	},
	thumbnailPreview: {
		height: 100,
		backgroundColor: '#0F1224',
		alignItems: 'center',
		justifyContent: 'center',
		position: 'relative',
	},
	previewHeading: {
		fontSize: 9,
		fontWeight: '900',
		color: colors.accent,
		letterSpacing: 2,
	},
	previewTitleText: {
		fontSize: 16,
		fontWeight: '900',
		color: '#FFF',
		textShadowColor: 'rgba(0, 245, 255, 0.8)',
		textShadowOffset: { width: 0, height: 1 },
		textShadowRadius: 6,
		marginTop: 4,
	},
	glowBorder: {
		position: 'absolute',
		top: 6,
		bottom: 6,
		left: 6,
		right: 6,
		borderWidth: 1.5,
		borderRadius: 4,
		opacity: 0.5,
	},
	thumbnailMeta: {
		padding: 12,
	},
	metaLabel: {
		fontSize: 10,
		color: colors.textMuted,
		fontWeight: '700',
		marginBottom: 2,
	},
	metaVal: {
		color: colors.text,
		fontWeight: 'bold',
	},
	layersHeader: {
		fontSize: 9,
		fontWeight: '900',
		color: colors.accentSecondary,
		marginTop: 8,
		marginBottom: 4,
		letterSpacing: 1,
	},
	layerText: {
		fontSize: 10,
		color: colors.textMuted,
		marginLeft: 4,
		marginBottom: 2,
	},
	timelineDesc: {
		fontSize: 11,
		color: colors.textMuted,
		marginBottom: 14,
		lineHeight: 15,
	},
	timelineTracks: {
		backgroundColor: '#080A15',
		borderRadius: 8,
		padding: 8,
		borderWidth: 1,
		borderColor: '#1E2544',
	},
	timelineScale: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		paddingHorizontal: 54,
		marginBottom: 6,
	},
	scaleText: {
		fontSize: 8,
		color: colors.textMuted,
		fontFamily: 'System',
	},
	track: {
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 8,
	},
	trackLabelBox: {
		width: 46,
		paddingRight: 6,
		alignItems: 'flex-end',
	},
	trackLabel: {
		fontSize: 9,
		fontWeight: '900',
		color: colors.textMuted,
	},
	trackContent: {
		flex: 1,
		height: 28,
		borderRadius: 4,
		borderWidth: 1,
		justifyContent: 'center',
		paddingHorizontal: 8,
		position: 'relative',
	},
	trackContentText: {
		fontSize: 9,
		fontWeight: '700',
		color: colors.text,
	},
	beatDropLine: {
		position: 'absolute',
		width: 1.5,
		height: '100%',
		backgroundColor: '#FFAA00',
		opacity: 0.6,
	},
	trackScroll: {
		flex: 1,
	},
	videoTrackContainer: {
		flexDirection: 'row',
		gap: 4,
	},
	videoClip: {
		height: 28,
		borderRadius: 4,
		borderWidth: 1,
		borderColor: '#1E2544',
		alignItems: 'center',
		justifyContent: 'center',
	},
	clipText: {
		fontSize: 8,
		fontWeight: '800',
		color: colors.text,
	},
	clipSub: {
		fontSize: 7,
		color: colors.textMuted,
	},
	suggestionsBox: {
		marginTop: 14,
		backgroundColor: 'rgba(0, 245, 255, 0.02)',
		padding: 10,
		borderRadius: 8,
		borderWidth: 1,
		borderColor: 'rgba(0, 245, 255, 0.1)',
		marginBottom: 10,
	},
	suggestionsTitle: {
		fontSize: 10,
		fontWeight: '900',
		color: colors.accent,
		letterSpacing: 1,
		marginBottom: 6,
	},
	suggestionBullet: {
		fontSize: 11,
		color: colors.textMuted,
		lineHeight: 16,
		marginBottom: 4,
	},
	highlightText: {
		color: colors.accent,
		fontWeight: 'bold',
	},
});
