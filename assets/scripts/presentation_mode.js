// Wrapped in a function because page scripts share one global scope.
(() => {
  const SCREEN_STEP_KEYS = { ArrowLeft: -1, ArrowRight: 1 };
  // The deepest heading level that starts a new screen.
  const SPLIT_LEVEL = 3;

  const wrapper = document.querySelector(".content-wrapper");
  let presenting = false;

  const contentElements = () =>
    Array.from(wrapper.children).filter(
      (element) => !element.matches(".toc, .toc-toggle")
    );

  // Buttons show only an icon, so each needs a name for hover and for screen
  // readers.
  const createIconButton = (icon, label, className) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `${className} btn btn-light btn-sm`;
    button.innerHTML = `<i class="bi ${icon}" aria-hidden="true"></i>`;
    button.title = label;
    button.setAttribute("aria-label", label);
    return button;
  };

  const presentButton = createIconButton(
    "bi-easel",
    "Present",
    "presentationButton"
  );
  const previousButton = createIconButton(
    "bi-chevron-left",
    "Previous screen (left arrow)",
    "presentationBarButton"
  );
  const nextButton = createIconButton(
    "bi-chevron-right",
    "Next screen (right arrow)",
    "presentationBarButton"
  );
  const exitButton = createIconButton(
    "bi-x-lg",
    "Exit presentation mode (Esc)",
    "presentationBarButton"
  );

  const screenCounter = document.createElement("span");
  screenCounter.className = "presentationCounter";

  // Marks the bar as belonging to the mode, matching the button that starts it.
  const modeIcon = document.createElement("i");
  modeIcon.className = "bi bi-easel";
  modeIcon.title = "Presentation mode";
  modeIcon.setAttribute("role", "img");
  modeIcon.setAttribute("aria-label", "Presentation mode");

  const controlBar = document.createElement("div");
  controlBar.className = "presentationBar";
  controlBar.setAttribute("role", "group");
  controlBar.setAttribute("aria-label", "Presentation controls");
  controlBar.hidden = true;
  controlBar.append(
    modeIcon,
    previousButton,
    screenCounter,
    nextButton,
    exitButton
  );

  // Screen readers say nothing when content is swapped, so changes are written
  // here. The region must be on the page before its text first changes.
  const announcer = document.createElement("div");
  announcer.className = "visually-hidden";
  announcer.setAttribute("role", "status");

  const announce = (message) => {
    announcer.textContent = message;
  };

  const headingLevel = (element) => {
    const match = element.tagName.match(/^H([1-6])$/);
    return match ? Number(match[1]) : null;
  };

  const startsScreen = (element) => {
    const level = headingLevel(element);
    return level !== null && level <= SPLIT_LEVEL;
  };

  // A screen holding only headings, followed by a deeper heading, would show a
  // bare title, so the two share one screen.
  const isBareTitle = (screen, nextHeading) =>
    screen.every((element) => headingLevel(element) !== null) &&
    headingLevel(nextHeading) > headingLevel(screen.at(-1));

  const groupIntoScreens = (elements) => {
    const screens = [];
    let screen = [];
    let hasHeading = false;

    for (const element of elements) {
      if (startsScreen(element)) {
        // Content before the first heading stays with the first screen.
        if (hasHeading && !isBareTitle(screen, element)) {
          screens.push(screen);
          screen = [];
        }
        hasHeading = true;
      }
      screen.push(element);
    }

    if (screen.length) {
      screens.push(screen);
    }
    return screens;
  };

  const elementBeingRead = () => {
    const readingLine = window.innerHeight / 3;
    const visible = contentElements().filter(
      (element) => element.getClientRects().length > 0
    );
    return (
      visible.findLast(
        (element) => element.getBoundingClientRect().top <= readingLine
      ) ?? visible[0]
    );
  };

  const topLevelElementContaining = (node) =>
    contentElements().find((element) => element.contains(node));

  const linkedElement = (hash) => {
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    return target && topLevelElementContaining(target) ? target : null;
  };

  // Replacing the entry keeps the back button from stepping through screens.
  const setUrlHash = (id) =>
    history.replaceState(history.state, "", `#${id}`);

  // The reading line can miss a linked heading: a short section leaves the next
  // heading above the line, and the last sections can't scroll up to it.
  const elementToPresent = () => {
    const target = linkedElement(window.location.hash);
    if (target) {
      const { top } = target.getBoundingClientRect();
      const pageBottom = document.documentElement.scrollHeight;
      const atBottom = window.scrollY + window.innerHeight >= pageBottom - 1;
      const atTop = Math.abs(top) <= 1;
      if (atTop || (atBottom && top >= 0 && top < window.innerHeight)) {
        return topLevelElementContaining(target);
      }
    }
    return elementBeingRead();
  };

  // Bootstrap turns on smooth scrolling, so instant has to be requested.
  const scrollInstantly = (top) =>
    window.scrollTo({ top, behavior: "instant" });

  const updateControlBar = (index, count) => {
    screenCounter.textContent = `${index + 1} / ${count}`;
    previousButton.disabled = index === 0;
    nextButton.disabled = index === count - 1;
  };

  const showScreenContaining = (target) => {
    const screens = groupIntoScreens(contentElements());
    const currentIndex = screens.findIndex((screen) => screen.includes(target));
    updateControlBar(currentIndex, screens.length);

    const heading = screens[currentIndex].find(
      (element) => headingLevel(element) !== null
    );
    if (heading) {
      setUrlHash(heading.id);
    }
    const position = `Screen ${currentIndex + 1} of ${screens.length}`;
    const title = heading ? `: ${heading.textContent.trim()}` : "";
    const entering = presenting ? "" : "Presentation mode on. ";
    announce(entering + position + title);

    for (const screen of screens) {
      const isCurrent = screen.includes(target);
      screen.forEach((element, index) => {
        element.classList.toggle("presentationHidden", !isCurrent);
        element.classList.toggle("presentationTop", isCurrent && index === 0);
      });
    }
    scrollInstantly(0);
  };

  const showLinkedElement = (target) => {
    const container = topLevelElementContaining(target);
    showScreenContaining(container);
    // A screen's opening heading is already in view at the top.
    if (
      target !== container ||
      !container.classList.contains("presentationTop")
    ) {
      target.scrollIntoView({ behavior: "instant" });
    }
    setUrlHash(target.id);
  };

  const closeTableOfContents = () => {
    // Clicking the button also keeps its arrow icon in step with the panel.
    if (wrapper.querySelector(".toc.show")) {
      wrapper.querySelector(".toc-toggle").click();
    }
  };

  const showAdjacentScreen = (step) => {
    const screens = groupIntoScreens(contentElements());
    const currentIndex = screens.findIndex(
      (screen) => !screen[0].classList.contains("presentationHidden")
    );
    const adjacent = screens[currentIndex + step];
    if (adjacent) {
      showScreenContaining(adjacent[0]);
    }
  };

  const showWholePage = () => {
    const target = elementBeingRead();
    const offset = target.getBoundingClientRect().top;
    contentElements().forEach((element) =>
      element.classList.remove("presentationHidden", "presentationTop")
    );
    wrapper.classList.remove("presentationActive");
    scrollInstantly(
      window.scrollY + target.getBoundingClientRect().top - offset
    );
  };

  const togglePresentation = () => {
    if (presenting) {
      showWholePage();
      announce("Presentation mode off");
    } else {
      const target = elementToPresent();
      wrapper.classList.add("presentationActive");
      showScreenContaining(target);
    }
    presenting = !presenting;
    presentButton.hidden = presenting;
    controlBar.hidden = !presenting;
  };

  if (contentElements().length) {
    presentButton.addEventListener("click", togglePresentation);
    exitButton.addEventListener("click", togglePresentation);
    previousButton.addEventListener("click", () => showAdjacentScreen(-1));
    nextButton.addEventListener("click", () => showAdjacentScreen(1));
    document.body.append(presentButton, controlBar, announcer);
  }

  const isTyping = (target) =>
    target.isContentEditable || target.matches("input, textarea, select");

  document.addEventListener("keydown", (event) => {
    const hasModifier =
      event.ctrlKey || event.metaKey || event.altKey || event.shiftKey;
    if (hasModifier || event.repeat || isTyping(event.target)) {
      return;
    }

    if (presenting && event.key === "Escape") {
      togglePresentation();
    } else if (presenting && event.key in SCREEN_STEP_KEYS) {
      // Otherwise the arrow would also scroll the page sideways.
      event.preventDefault();
      showAdjacentScreen(SCREEN_STEP_KEYS[event.key]);
    }
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    const hasModifier =
      event.ctrlKey || event.metaKey || event.altKey || event.shiftKey;
    if (!presenting || !link || hasModifier) {
      return;
    }
    const target = linkedElement(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      showLinkedElement(target);
      if (link.closest(".toc")) {
        closeTableOfContents();
      }
    }
  });

  // Covers hashes typed into the address bar.
  window.addEventListener("hashchange", () => {
    const target = linkedElement(window.location.hash);
    if (presenting && target) {
      showLinkedElement(target);
    }
  });
})();
