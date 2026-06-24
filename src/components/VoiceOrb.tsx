import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Text, Pressable, Animated, Easing } from 'react-native';
import { colors } from '../theme';
import { ZoyaState } from '../utils/zoyaStore';

interface VoiceOrbProps {
	state: ZoyaState;
	soundLevel: number;
	onPress: () => void;
}

export default function VoiceOrb({ state, soundLevel, onPress }: VoiceOrbProps) {
	// Animations refs
	const pulseAnim = useRef(new Animated.Value(1)).current;
	const rotateAnim = useRef(new Animated.Value(0)).current;

	useEffect(() => {
		// Constant subtle breathing pulse animation
		Animated.loop(
			Animated.sequence([
				Animated.timing(pulseAnim, {
					toValue: 1.08,
					duration: 1500,
					easing: Easing.inOut(Easing.ease),
					useNativeDriver: true,
				}),
				Animated.timing(pulseAnim, {
					toValue: 0.95,
					duration: 1500,
					easing: Easing.inOut(Easing.ease),
					useNativeDriver: true,
				}),
			])
		).start();

		// Continuous spinning for outer tech rings
		Animated.loop(
			Animated.timing(rotateAnim, {
				toValue: 1,
				duration: 8000,
				easing: Easing.linear,
				useNativeDriver: true,
			})
		).start();
	}, []);

	// Rotate interpolation
	const spin = rotateAnim.interpolate({
		inputRange: [0, 1],
		outputRange: ['0deg', '360deg'],
	});

	// Get corresponding styling based on Zoya's state
	const getStateStyles = () => {
		switch (state) {
			case 'disconnected':
				return {
					color: colors.danger,
					shadowColor: colors.danger,
					title: 'DISCONNECTED',
					glowSize: 4,
				};
			case 'connecting':
				return {
					color: '#FFAA00',
					shadowColor: '#FFAA00',
					title: 'CONNECTING...',
					glowSize: 8,
				};
			case 'listening':
				return {
					color: colors.accent,
					shadowColor: colors.accent,
					title: 'LISTENING',
					glowSize: 15 + (soundLevel / 5),
				};
			case 'thinking':
				return {
					color: colors.accentSecondary,
					shadowColor: colors.accentSecondary,
					title: 'THINKING...',
					glowSize: 10 + (soundLevel / 6),
				};
			case 'speaking':
				return {
					color: '#FF00AA', // High contrast energetic pink
					shadowColor: '#FF00AA',
					title: 'SPEAKING',
					glowSize: 12 + (soundLevel / 4),
				};
			case 'executing':
				return {
					color: colors.success,
					shadowColor: colors.success,
					title: 'EXECUTING COMMAND',
					glowSize: 22,
				};
			default:
				return {
					color: colors.accent,
					shadowColor: colors.accent,
					title: 'IDLE',
					glowSize: 8,
				};
		}
	};

	const stateConfig = getStateStyles();

	// Dynamic scaling based on speech energy level
	const levelScale = 1 + (soundLevel / 220);

	return (
		<View style={styles.container}>
			<Pressable onPress={onPress} style={styles.pressableZone}>
				{/* Background Glow Field */}
				<View style={[
					styles.glowField,
					{
						backgroundColor: stateConfig.color,
						opacity: state === 'disconnected' ? 0.05 : 0.12,
						transform: [{ scale: levelScale * 1.5 }],
					}
				]} />

				{/* Pulsing Outer Tech Ring */}
				<Animated.View style={[
					styles.outerTechRing,
					{
						borderColor: stateConfig.color,
						opacity: state === 'disconnected' ? 0.2 : 0.6,
						transform: [
							{ rotate: spin },
							{ scale: pulseAnim }
						]
					}
				]}>
					<View style={[styles.techDot, { backgroundColor: stateConfig.color }]} />
					<View style={[styles.techDotSecondary, { backgroundColor: stateConfig.color }]} />
				</Animated.View>

				{/* Middle Concentric Ring */}
				<Animated.View style={[
					styles.middleRing,
					{
						borderColor: stateConfig.color,
						borderStyle: state === 'thinking' ? 'dashed' : 'solid',
						opacity: 0.4,
						transform: [
							{ scale: pulseAnim },
							{ scaleX: levelScale }
						]
					}
				]} />

				{/* Main Core Orb */}
				<Animated.View style={[
					styles.coreOrb,
					{
						backgroundColor: stateConfig.color,
						shadowColor: stateConfig.shadowColor,
						shadowRadius: stateConfig.glowSize,
						elevation: stateConfig.glowSize / 1.5,
						transform: [
							{ scale: pulseAnim },
							{ scale: levelScale }
						]
					}
				]}>
					{/* Core Glass overlay reflections */}
					<View style={styles.glassReflection} />
					<View style={styles.glassReflectionInner} />
				</Animated.View>

				{/* State text floating below orb */}
				<View style={styles.badgeContainer}>
					<View style={[styles.statePulseIndicator, { backgroundColor: stateConfig.color }]} />
					<Text style={[styles.stateTitle, { color: stateConfig.color }]}>
						{stateConfig.title}
					</Text>
				</View>
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		alignItems: 'center',
		justifyContent: 'center',
		height: 310,
		width: '100%',
	},
	pressableZone: {
		alignItems: 'center',
		justifyContent: 'center',
		height: '100%',
		width: '100%',
		position: 'relative',
	},
	glowField: {
		position: 'absolute',
		width: 180,
		height: 180,
		borderRadius: 90,
		zIndex: 1,
	},
	outerTechRing: {
		position: 'absolute',
		width: 170,
		height: 170,
		borderRadius: 85,
		borderWidth: 1.5,
		borderStyle: 'dashed',
		zIndex: 2,
		alignItems: 'center',
		justifyContent: 'center',
	},
	techDot: {
		position: 'absolute',
		top: -4,
		width: 8,
		height: 8,
		borderRadius: 4,
	},
	techDotSecondary: {
		position: 'absolute',
		bottom: -4,
		width: 8,
		height: 8,
		borderRadius: 4,
	},
	middleRing: {
		position: 'absolute',
		width: 140,
		height: 140,
		borderRadius: 70,
		borderWidth: 1,
		zIndex: 3,
	},
	coreOrb: {
		width: 100,
		height: 100,
		borderRadius: 50,
		zIndex: 4,
		justifyContent: 'center',
		alignItems: 'center',
		shadowOffset: { width: 0, height: 0 },
		shadowOpacity: 0.9,
		position: 'relative',
	},
	glassReflection: {
		position: 'absolute',
		top: 8,
		left: 18,
		width: 64,
		height: 30,
		borderRadius: 20,
		backgroundColor: 'rgba(255, 255, 255, 0.45)',
		transform: [{ rotate: '-15deg' }],
	},
	glassReflectionInner: {
		position: 'absolute',
		bottom: 12,
		right: 18,
		width: 25,
		height: 12,
		borderRadius: 10,
		backgroundColor: 'rgba(255, 255, 255, 0.2)',
	},
	badgeContainer: {
		position: 'absolute',
		bottom: 15,
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: 'rgba(17, 19, 34, 0.85)',
		paddingVertical: 5,
		paddingHorizontal: 14,
		borderRadius: 20,
		borderWidth: 1,
		borderColor: '#1E2544',
		zIndex: 5,
	},
	statePulseIndicator: {
		width: 6,
		height: 6,
		borderRadius: 3,
		marginRight: 8,
	},
	stateTitle: {
		fontSize: 11,
		fontWeight: '900',
		letterSpacing: 2,
		fontFamily: 'System',
	},
});
