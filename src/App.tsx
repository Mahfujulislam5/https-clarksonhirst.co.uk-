import { useState } from 'react';
import PointerAura from './components/PointerAura';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import PracticeAreasSection from './components/PracticeAreasSection';
import PeopleSection from './components/PeopleSection';
import FeesAndLegalAidSection from './components/FeesAndLegalAidSection';
import OfficesAndContactSection from './components/OfficesAndContactSection';
import Footer from './components/Footer';
import {
  DEFAULT_CHAMBERS_THEME,
  PRACTICE_CATEGORIES,
} from './data/clarksonHirstData';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroPreviewCategoryId, setHeroPreviewCategoryId] = useState<
    string | null
  >(null);
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    PRACTICE_CATEGORIES[0].id
  );
  const [preselectedCategory, setPreselectedCategory] = useState('');

  const heroCategory = PRACTICE_CATEGORIES.find(
    (c) => c.id === heroPreviewCategoryId
  );
  const activeTheme = heroCategory
    ? heroCategory.theme
    : DEFAULT_CHAMBERS_THEME;

  const handlePreviewCategory = (categoryId: string | null) => {
    setHeroPreviewCategoryId(categoryId);
    if (categoryId) {
      setActiveCategoryId(categoryId);
    }
  };

  const handleJumpToCategory = (categoryId: string) => {
    setActiveCategoryId(categoryId);
    setHeroPreviewCategoryId(categoryId);
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategoryForEnquiry = (categoryTitle: string) => {
    setPreselectedCategory(categoryTitle);
    const el = document.getElementById('callback');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="min-h-screen text-[#f8fafc] transition-colors duration-700"
      style={{ backgroundColor: activeTheme.baseBg }}
    >
      <PointerAura
        accentHex={activeTheme.accentHex}
        glowColor={activeTheme.glowColor}
      />

      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
        accentHex={activeTheme.accentHex}
        glowColor={activeTheme.glowColor}
        onSelectService={handleJumpToCategory}
      />

      <main>
        <HeroSection
          activeCategoryId={heroPreviewCategoryId}
          onPreviewCategory={handlePreviewCategory}
          onJumpToCategory={handleJumpToCategory}
        />
        <AboutSection accentHex={activeTheme.accentHex} />
        <PracticeAreasSection
          activeCategoryId={activeCategoryId}
          onSelectCategory={(id) => {
            setActiveCategoryId(id);
            setHeroPreviewCategoryId(id);
          }}
          onSelectCategoryForEnquiry={handleSelectCategoryForEnquiry}
        />
        <PeopleSection accentHex={activeTheme.accentHex} />
        <FeesAndLegalAidSection accentHex={activeTheme.accentHex} />
        <OfficesAndContactSection
          preselectedCategory={preselectedCategory}
          accentHex={activeTheme.accentHex}
        />
      </main>

      <Footer />
    </div>
  );
}
