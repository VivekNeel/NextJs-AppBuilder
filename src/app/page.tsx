// app/frames/page.tsx
'use client';

import dynamic from 'next/dynamic';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
// If you set up an IconsProvider earlier, wrap with it here too

const PhonePreview = dynamic(() => import('./PhonePreview'), { ssr: false });
const HomePreview = dynamic(() => import('./HomePreview'), { ssr: false });

export default function FramesPage() {
  return (
    <PaperProvider>
      <div style={{ padding: 24, display: 'grid', gap: 24 }}>
        <h1 style={{ margin: 0 }}>Device Frames</h1>

        <PhonePreview device="iPhone X" color="black" width={390} height={844}>
          <HomePreview />
        </PhonePreview>
        <PhonePreview device="Samsung Galaxy S5" color="black" width={360} height={800}
        > 
          <HomePreview />
        </PhonePreview>
      </div>
    </PaperProvider>
  );
}
