const isExternalURL = (url) => {
	try {
		return new URL(url, location.href).origin !== location.origin;
	} catch (error) {
		return false;
	}
};

const findAnchor = (event) => {
	const { target } = event;

	if (target instanceof Element) {
		if (target instanceof HTMLAnchorElement) {
			return target;
		}

		const closestAnchor = target.closest("a");
		if (closestAnchor instanceof HTMLAnchorElement) {
			return closestAnchor;
		}
	}

	const path = event.composedPath?.() ?? [];
	return path.find(node => node instanceof HTMLAnchorElement);
};

const shouldHandleEvent = (event) => {
	if (event.type === "click") {
		return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
	}

	if (event.type === "auxclick") {
		return event.button === 1;
	}

	if (event.type === "keydown") {
		return event.key === "Enter";
	}

	return false;
};

const handleEvent = (event) => {
	const anchor = findAnchor(event);

	if (!shouldHandleEvent(event)) {
		return;
	}

	if (!anchor?.href) {
		return;
	}

	if (!isExternalURL(anchor.href)) {
		return;
	}

	event.preventDefault();
	event.stopPropagation();
	event.stopImmediatePropagation();
	browser.runtime.sendMessage(anchor.href);
};

document.addEventListener("click", handleEvent, { capture: true });
document.addEventListener("auxclick", handleEvent, { capture: true });
document.addEventListener("keydown", handleEvent, { capture: true });
