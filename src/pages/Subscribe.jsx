import { useState } from "react";
import { Button, Container } from "react-bootstrap";
import AnimationTitles from "../components/functions/AnimationTitles";

function Subscribe() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe() {
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  }

  return (
    <div className="subscribe">
      <Container>
        <AnimationTitles
          title="Subscribe to get fresh news update about our properties"
          className="title text-center mx-auto w-75"
        />
        <p className="gray-50 text-center mt-3 mb-5">
          Stay up to date with Renting-Platform or get involved in our community
        </p>
        {subscribed ? (
          <p className="text-center text-success fs-5">
            ✓ Successfully subscribed!
          </p>
        ) : (
          <div className="d-flex justify-content-between align-items-center mx-auto p-1">
            <input
              type="email"
              placeholder="Enter Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
              className="bg-transparent border-0 text-white ps-1 w-100"
            />
            <Button className="m-0" onClick={handleSubscribe}>
              Subscribe
            </Button>
          </div>
        )}
      </Container>
    </div>
  );
}

export default Subscribe;
