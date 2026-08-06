import React from 'react';
import { CardOneGauge } from './CardOneGauge';
import { CardTwoPromote } from './CardTwoPromote';
import { CardThreeContent } from './CardThreeContent';
import { BannerData, ColorTheme } from '../types';

interface BannerContainerProps {
  data: BannerData;
  theme: ColorTheme;
  containerRef?: React.RefObject<HTMLDivElement | null>;
}

export const BannerContainer: React.FC<BannerContainerProps> = ({
  data,
  theme,
  containerRef,
}) => {
  return (
    <div 
      ref={containerRef}
      className="w-full max-w-7xl mx-auto"
      id="closify-banner-export"
    >
      {/* 3 Cards Side-by-Side Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-14 items-stretch">
        {/* Card 1 */}
        <CardOneGauge
          percentage={data.cards.card1.gaugePercentage}
          placeholderText={data.cards.card1.searchPlaceholder}
          title={data.cards.card1.title}
          description={data.cards.card1.description}
          theme={theme}
        />

        {/* Card 2 */}
        <CardTwoPromote
          title={data.cards.card2.title}
          description={data.cards.card2.description}
          theme={theme}
        />

        {/* Card 3 */}
        <CardThreeContent
          priorityCount={data.cards.card3.priorityCount}
          title={data.cards.card3.title}
          description={data.cards.card3.description}
          theme={theme}
        />
      </div>
    </div>
  );
};
