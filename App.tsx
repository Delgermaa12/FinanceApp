import React, {useState} from 'react';
import InventoryListScreen, {
  InventoryListItem,
} from './src/screens/InventoryList';
import InventoryDetailScreen from './src/screens/InventoryDetail';

export default function App() {
  const [selectedSurvey, setSelectedSurvey] = useState<InventoryListItem | null>(
    null,
  );

  if (selectedSurvey) {
    return (
      <InventoryDetailScreen
        survey={selectedSurvey}
        onBack={() => setSelectedSurvey(null)}
      />
    );
  }

  return <InventoryListScreen onSelectSurvey={setSelectedSurvey} />;
}