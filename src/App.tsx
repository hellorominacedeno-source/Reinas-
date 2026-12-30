import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { AboutAndAreasSection } from './components/AboutAndAreasSection';
import { QuoteEstimatorSection } from './components/QuoteEstimatorSection';
import { ReviewsAndFaqSection } from './components/ReviewsAndFaqSection';
import { getTranslations } from './data/translations';
import type {
  CleaningFrequency,
  FairfieldTown,
  Language,
  PropertyType,
  ServiceLevel,
} from './utils/estimator';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [propertyType, setPropertyType] = useState<PropertyType>('Residential');
  const [serviceLevel, setServiceLevel] = useState<ServiceLevel>('Standard');
  const [rooms, setRooms] = useState<number>(4);
  const [frequency, setFrequency] = useState<CleaningFrequency>('Bi-Weekly');
  const [town, setTown] = useState<FairfieldTown>('Norwalk');

  const t = getTranslations(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePropertyTypeChange = (nextProp: PropertyType) => {
    setPropertyType(nextProp);
    if (nextProp === 'Commercial') {
      setServiceLevel('Commercial');
    } else if (serviceLevel === 'Commercial') {
      setServiceLevel('Standard');
    }
  };

  const handleSelectService = (prop: PropertyType, level: ServiceLevel) => {
    setPropertyType(prop);
    setServiceLevel(level);
    scrollToQuote();
  };

  const handleSelectTown = (selected: FairfieldTown) => {
    setTown(selected);
    scrollToQuote();
  };

  const handleResetEstimate = () => {
    setPropertyType('Residential');
    setServiceLevel('Standard');
    setRooms(4);
    setFrequency('Bi-Weekly');
    setTown('Norwalk');
  };

  return (
    <div className="min-h-screen bg-cream-warm text-charcoal">
      <Header lang={lang} onLanguageChange={setLang} t={t} />

      <main>
        <HeroSection t={t} />
        <ServicesSection t={t} onSelectService={handleSelectService} />
        <BeforeAfterSection t={t} />
        <AboutAndAreasSection
          t={t}
          selectedTown={town}
          onSelectTown={handleSelectTown}
        />
        <QuoteEstimatorSection
          lang={lang}
          t={t}
          propertyType={propertyType}
          serviceLevel={serviceLevel}
          rooms={rooms}
          frequency={frequency}
          town={town}
          onPropertyTypeChange={handlePropertyTypeChange}
          onServiceLevelChange={setServiceLevel}
          onRoomsChange={setRooms}
          onFrequencyChange={setFrequency}
          onTownChange={setTown}
          onResetAll={handleResetEstimate}
        />
        <ReviewsAndFaqSection t={t} onSelectTown={handleSelectTown} />
      </main>
    </div>
  );
}
