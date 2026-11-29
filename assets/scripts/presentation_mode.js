// Wrapped in a function because page scripts share one global scope.
(() => {
  const TOGGLE_KEY = "f";
  const SCREEN_STEP_KEYS = { ArrowLeft: -1, ArrowRight: 1 };
  // The deepest heading level that starts a new screen.
  const SPLIT_LEVEL = 3;

  const wrapper = document.querySelector(".content-wrapper");
  let presenting = false;

  const contentElements = () =>
    Array.from(wrapper.children).filter(
      (element) => !element.matches(".toc, .toc-toggle")
    );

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

  // Bootstrap turns on smooth scrolling, so instant has to be requested.
  const scrollInstantly = (top) =>
    window.scrollTo({ top, behavior: "instant" });

  const showScreenContaining = (target) => {
    for (const screen of groupIntoScreens(contentElements())) {
      const isCurrent = screen.includes(target);
      screen.forEach((element, index) => {
        element.classList.toggle("presentationHidden", !isCurrent);
        element.classList.toggle("presentationTop", isCurrent && index === 0);
      });
    }
    scrollInstantly(0);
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
    scrollInstantly(
      window.scrollY + target.getBoundingClientRect().top - offset
    );
  };

  const isTyping = (target) =>
    target.isContentEditable || target.matches("input, textarea, select");

  document.addEventListener("keydown", (event) => {
    const hasModifier =
      event.ctrlKey || event.metaKey || event.altKey || event.shiftKey;
    if (hasModifier || event.repeat || isTyping(event.target)) {
      return;
    }
    if (!contentElements().length) {
      return;
    }

    if (event.key === TOGGLE_KEY) {
      if (presenting) {
        showWholePage();
      } else {
        showScreenContaining(elementBeingRead());
      }
      presenting = !presenting;
    } else if (presenting && event.key in SCREEN_STEP_KEYS) {
      // Otherwise the arrow would also scroll the page sideways.
      event.preventDefault();
      showAdjacentScreen(SCREEN_STEP_KEYS[event.key]);
    }
  });
})();
