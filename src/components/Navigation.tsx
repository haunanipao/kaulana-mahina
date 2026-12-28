import { usePreference } from "../hooks/usePreference";
import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Logo } from "./Logo";
import { Matariki } from "./Matariki";
import { CalendarMenu, sections, type MenuProps } from "./CalendarMenu";

function jump(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const heading = target.querySelector<HTMLElement>("h2") ?? target;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  target.scrollIntoView({ block: "start", behavior: "instant" });
}

export function Navigation(controls: MenuProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("moondial");
  const [discovery, setDiscovery] = usePreference(
    "sessionStorage",
    "kaulana.menuSeen",
    ["new", "seen"] as const,
    "new",
  );
  const destination = useRef<string | null>(null);
  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    function locate() {
      setScrolled(window.scrollY > 50);
      const line = window.innerHeight * 0.35;
      let current = "moondial";
      for (const section of targets) {
        if (section && section.getBoundingClientRect().top <= line)
          current = section.id;
      }
      setActive(current);
    }
    locate();
    window.addEventListener("scroll", locate, { passive: true });
    window.addEventListener("resize", locate);
    return () => {
      window.removeEventListener("scroll", locate);
      window.removeEventListener("resize", locate);
    };
  }, []);

  function toggle(next: boolean) {
    setOpen(next);
    if (next && discovery === "new") setDiscovery("seen");
  }

  return (
    <Dialog.Root open={open} onOpenChange={toggle}>
      <header
        className={"site-header " + (scrolled ? "nav-glass" : "nav-base")}
      >
        <div>
          <Logo onClick={() => jump("moondial")} />
          <Dialog.Trigger
            className="open-menu"
            aria-label="Menu"
            data-discover={discovery === "new"}
          >
            <Matariki south={!!controls.south} />
          </Dialog.Trigger>
        </div>
      </header>
      <Dialog.Overlay className="menu-shade" />
      <Dialog.Content
        className="calendar-menu"
        aria-describedby={undefined}
        onCloseAutoFocus={(event) => {
          if (destination.current) {
            event.preventDefault();
            jump(destination.current);
            destination.current = null;
          }
        }}
      >
        <CalendarMenu
          controls={controls}
          active={active}
          onNavigate={(id) => {
            destination.current = id;
            setOpen(false);
          }}
        />
      </Dialog.Content>
    </Dialog.Root>
  );
}
