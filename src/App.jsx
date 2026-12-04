import React from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import ServiceCard from './components/ServiceCard';
import AppPromo from './components/AppPromo';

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

  const servicesData = [
    {
      id: 1,
      title: 'Կապիտալի շուկաներ',
      description:
        'Մենք բարեհաջող կերպով իրականացրել ենք բազմաթիվ աննախադեպ և նշանակալի գործարքներ և նոր հնարավորություններ ենք ստեղծել ներդրողների համար` վաստակելով նորարար ներդրումային բանկի վարկանիշ։',
      buttonText: 'Իմացեք ավելին',
      image:
        'https://ameriabank.am/Portals/0/Images/investment/illustrations/capital-market-icon.png',
    },
    {
      id: 2,
      title: 'Ձեռքբերումներ և միաձուլումներ',
      description:
        'Մենք կօգնենք արդյունավետ կառավարել ձեռքբերման և միաձուլման գործընթացները, ապահովել դրանցից բխող օգուտները։',
      buttonText: 'Իմացեք ավելին',
      image:
        'https://ameriabank.am/Portals/0/Images/investment/illustrations/marges-icon.png',
    },
    {
      id: 3,
      title: 'Կորպորատիվ ֆինանսներ',
      description:
        'Մենք առաջարկում ենք ֆինանսական գործիքներ և ծառայություններ՝ ուղղված մեր հաճախորդների հատուկ կարիքներին։',
      buttonText: 'Իմացեք ավելին',
      image:
        'https://ameriabank.am/Portals/0/Images/investment/illustrations/corporative-finance-icon.png',
    },
    {
      id: 4,
      title: 'Բրոքերային ծառայություններ',
      description:
        'Ուզո՞ւմ եք ստանալ լրացուցիչ եկամուտի հնարավորություն։ Բացե՛ք բրոքերային հաշիվ և վաստակե՛ք արժեթղթերի շուկայի միջոցով՝ գնելով համաշխարհային գիգանտ կազմակերպությունների բաժնետոմսեր և պարտատոմսեր։',
      buttonText: 'Իմացեք ավելին',
      image:
        'https://ameriabank.am/Portals/0/Images/investment/illustrations/brokerage-icon.png',
    },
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

      <section className="services-section">
        <div className="container services-grid">
          {servicesData.map((card) => (
            <ServiceCard
              key={card.id}
              title={card.title}
              description={card.description}
              buttonText={card.buttonText}
              image={card.image}
            />
          ))}
        </div>
      </section>

      <AppPromo
        image="https://ameriabank.am/Portals/0/Images/internal-pages/mobile-myinvest.png"
        title="Կառավարեք Ձեր պորտֆելը MyInvest-ով"
        description="Դիտեք Ձեր հայկական պարտատոմսերի պորտֆելը, ստացեք ընդհանուր տեղեկատվություն, հետևեք շահութաբերության փոփոխություններին ու սպասեք ավելիին։"
        buttonText="MyAmeria"
      />
    </div>
  );
}

export default App;