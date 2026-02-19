import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Story from './components/Story';
import EventDetails from './components/EventDetails';
import FAQ from './components/FAQ';
import GiftSection from './components/GiftSection';
import RSVP from './components/RSVP';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navigation />
      <Hero />
      <Story />
      <EventDetails />
      <FAQ />
      <GiftSection />
      <RSVP />
      <Footer />
    </div>
  );
}

export default App;
