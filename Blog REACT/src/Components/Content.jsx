import { StrictMode } from "react";
import TextType from './ScrollFloat.jsx';

function Content() { 
    return ( 
      <section className="hero">
        <div className="hero__left">
          <h1>
            <TextType 
              text={["Everyday Ux", "Your Ux Resource", "Welcome!"]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="|"
            />
          </h1>
          <p>
            Concise posts, actionable insights/tips, and ready-to-use resources for your everyday UX work. Craft, mindset and process. Access all content with free and paid memberships. <span role="img" aria-label="sparkles">✨</span> New content every week.<span role="img" aria-label="sparkles">✨</span>
          </p>
          <Input /> 
        </div>
        <div className="hero__right">
          <img src="/img/imgi_33_everyday-ux-homepage-image-5.png" alt="Decorative UX" />
        </div>
      </section>
    )
}

function Input() {
  return (
    <div className="input-group">
      <input type="email" placeholder="Your email address" required />
      <button>JOIN NOW</button>
    </div>
  );
}

export default Content;