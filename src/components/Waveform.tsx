import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { colors } from '../theme';

interface WaveformProps {
	active: boolean;
	soundLevel: number;
	state: string;
}

export default function Waveform({ active, soundLevel, state }: WaveformProps) {
	const barCount = 17;
	const [heights] = useState(() => 
		Array.from({ length: barCount }).map(() => new Animated.Value(4))
	);

	useEffect(() => {
		let isMounted = true;
		let intervalId: any;

		if (active && state !== 'disconnected') {
			// Trigger rapid random-amplitude animated jumps based on current state and volume levels
			intervalId = setInterval(() => {
				heights.forEach((anim, index) => {
					// Symmetric distribution (tallest in the middle, shorter at edges)
					const distanceToCenter = Math.abs(index - Math.floor(barCount / 2));
					const centerFactor = Math.max(0.1, 1 - (distanceToCenter / (barCount / 1.7)));

					let targetValue = 4;
					if (state === 'speaking') {
						targetValue = (soundLevel * 0.7 * centerFactor) + Math.random() * 15;
					} else if (state === 'listening') {
						targetValue = (soundLevel * 0.4 * centerFactor) + Math.random() * 8;
					} else if (state === 'thinking') {
						// Gentle rhythmic sine waves
						targetValue = (12 + Math.sin((Date.now() / 150) + index) * 10) * centerFactor;
					} else if (state === 'executing') {
						targetValue = (25 + Math.cos((Date.now() / 80) + index) * 18) * centerFactor;
					} else if (state === 'connecting') {
						targetValue = (8 + Math.sin((Date.now() / 300) + index) * 4) * centerFactor;
					}

					// Ensure boundary values
					const finalTarget = Math.max(4, Math.min(65, targetValue));

					Animated.spring(anim, {
						toValue: finalTarget,
						friction: 4,
						tension: 50,
						useNativeDriver: false,
					}).start();
				});
			}, 90);
		} else {
			// Static short lines
			heights.forEach((anim) => {
				Animated.timing(anim, {
					toValue: 4,
					duration: 300,
					useNativeDriver: false,
				}).start();
			});
		}

		return () => {
			isMounted = false;
			if (intervalId) clearInterval(intervalId);
		};
	}, [active, soundLevel, state]);

	// Color of the visualizer wave depending on the state
	const getWaveColor = () => {
		switch (state) {
			case 'listening':
				return colors.accent;
			case 'thinking':
				return colors.accentSecondary;
			case 'speaking':
				return '#FF00AA'; // Vibrant pink
			case 'executing':
				return colors.success;
			case 'connecting':
				return '#FFAA00';
			default:
				return '#1E2544';
		}
	};

	const barColor = getWaveColor();

	return (
		<View style={styles.container}>
			{heights.map((anim, i) => (
				<Animated.View
					key={i}
					style={[
						styles.bar,
						{
							height: anim,
							backgroundColor: barColor,
							shadowColor: barColor,
							shadowOpacity: state === 'disconnected' ? 0 : 0.4,
							shadowRadius: 4,
						},
					]}
				/>
			))}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		height: 70,
		width: '100%',
		gap: 3.5,
		paddingHorizontal: 20,
	},
	bar: {
		width: 4,
		borderRadius: 2,
		minHeight: 4,
	},
});
