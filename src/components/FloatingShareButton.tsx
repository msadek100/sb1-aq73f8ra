import React from 'react';
import ShareButton from './ShareButton';
import { generateWebsiteShareData } from '../utils/shareUtils';

const FloatingShareButton: React.FC = () => {
  const shareData = generateWebsiteShareData();

  return (
    <ShareButton 
      shareData={shareData}
      variant="floating"
      size="lg"
      showLabel={false}
      className="fixed bottom-6 right-6 z-40"
    />
  );
};

export default FloatingShareButton;