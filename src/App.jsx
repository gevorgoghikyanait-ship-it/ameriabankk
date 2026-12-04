import React from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';

function App() {
  const topTabsData = [
    { label: 'ԱՆՀԱՏՆԵՐԻՆ', active: false },
    { label: 'ԲԻԶՆԵՍԻՆ', active: false },
    { label: 'ՆԵՐԴՐՈՒՄԱՅԻՆ', active: true },
  ];

  const mainMenuData = [
    'Կապիտալի շուկաներ',
    'Ձեռքբերումներ և միաձուլումներ',
    'Կորպորատիվ ֆինանսներ',
    'Բրոքերային ծառայություններ',
    'Ավելին',
  ];

  return (
    <div>
      <Header
        topTabs={topTabsData}
        mainMenu={mainMenuData}
        phone="+374 10 56 11 11"
        buttonText="Օնլայն բանկինգ"
      />

      <HeroBanner
        hashtag="#ԲԱՆԿՀԱՂԹԱՆԱԿՆԵՐԻՄԱՍԻՆ"
        title="Դեպի նոր շուկաներ"
        subtitle="Իրագործելով Ձեր նախագծերը"
        image="https://ameriabank.am/Portals/0/Images/investment/investment-banner.png"
        sideButtonText="Ասա կարծիքդ"
      />
    </div>
  );
}

export default App;