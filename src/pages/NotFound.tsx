import { Eyebrow, PillButton, Reveal } from '../components/MotionPrimitives';

export default function NotFound() {
  return (
    <section data-cursor-theme="orange" className="flex min-h-[85vh] w-full flex-col items-center justify-center overflow-x-clip bg-[#FF5C00] px-5 pt-28 pb-20 text-center text-[#141413] sm:px-6">
      <Eyebrow onOrange>Error 404</Eyebrow>
      <Reveal className="mt-4">
        <h1 className="font-display text-5xl sm:text-7xl md:text-9xl">Wandered off</h1>
      </Reveal>
      <p className="mt-4 max-w-md text-base text-[#141413]/85">
        This page does not exist. Let&apos;s get you back to the home page.
      </p>
      <div className="mt-8">
        <PillButton to="/" variant="light">
          Back home
        </PillButton>
      </div>
    </section>
  );
}
