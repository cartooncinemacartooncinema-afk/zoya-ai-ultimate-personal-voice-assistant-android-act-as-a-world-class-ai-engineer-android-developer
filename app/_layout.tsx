import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ZoyaProvider } from '@/utils/zoyaStore';

export default function RootLayout() {
	return (
		<ZoyaProvider>
			<Stack
				screenOptions={{
					headerShown: false,
					contentStyle: { backgroundColor: '#07080F' },
				}}
			/>
			<StatusBar style="light" translucent />
		</ZoyaProvider>
	);
}
