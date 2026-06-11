import Hero from './components/Hero';
import StepHeader from './components/StepHeader';
import ApplicationForm from './components/ApplicationForm';
import CTAButton from './components/CTAButton';
import VideoTestimonials from './components/VideoTestimonials';
import ProofWall from './components/ProofWall';

function App() {
  return (
    <>
      <main className="page-main">
        <Hero />

        <StepHeader label="Step 2" headline="Apply To HT Inner Circle Below" />
        <ApplicationForm />

        <CTAButton />

        <VideoTestimonials />
        <ProofWall />
        <CTAButton />

        <div style={{ height: 64 }} />
      </main>
    </>
  );
}

export default App;
