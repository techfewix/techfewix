import { LuArrowRight } from "react-icons/lu";
import { Grad, LinkBtn, Page, wrap } from "../components/ui";

export default function NotFound() {
  return (
    <Page path="/404">
      <section className="grid min-h-svh place-items-center pb-16 pt-28 text-center">
        <div className={wrap}>
          <p className="font-display text-sm uppercase tracking-[.14em] text-a2">Error 404</p>
          <h1 className="my-4 font-display text-[clamp(2.4rem,7vw,5rem)] font-bold leading-[1.05]">Page <Grad>not found</Grad></h1>
          <p className="mx-auto mb-8 max-w-[44ch] text-mute">The page you’re looking for doesn’t exist or has moved.</p>
          <LinkBtn to="/" primary>Back to home <LuArrowRight size={16} /></LinkBtn>
        </div>
      </section>
    </Page>
  );
}
