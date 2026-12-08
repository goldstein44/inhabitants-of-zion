import Container from "@/components/shared/Container";
import Button from "@/components/shared/Button";
import MotionWrapper from "@/components/shared/MotionWrapper";

export default function DonationCTA() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-r from-purple-800 to-purple-900">
      <Container>
        <MotionWrapper>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-4">
              Your Generosity Makes a Difference
            </h2>
            <p className="text-purple-100 text-lg mb-8">
              Every contribution helps us provide practical support to widows,
              women and children who need it most.
            </p>
            <Button href="/donate" variant="gold" size="lg">
              Donate Today
            </Button>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}