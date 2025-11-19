// components/StoreProvider.tsx
'use client'; 

import { useState } from 'react';
import { Provider } from 'react-redux';
import { makeStore, AppStore } from '@/lib/store';
import React from 'react'; // Although not strictly needed for just React.ReactNode
import { PersistGate } from 'redux-persist/integration/react';
import { persistStore } from 'redux-persist';

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  
  // Use useState with an initializer function.
  // The function passed to useState runs only once, making it perfect for 
  // creating the single, persistent store instance.
  const [store] = useState<AppStore>(makeStore());
  // The 'store' variable now holds the AppStore object directly, 
  // and is guaranteed to be non-null and stable across renders.

  const [persistor] = useState(() => persistStore(store));

  // The 'store' variable is now accessed directly, which is safe during render.
   return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        {children}
      </PersistGate>
    </Provider>
  );
}