const reel = document.querySelector("[data-hero-reel]");

if (reel) {
	const video = reel.querySelector("video");
	const toggle = reel.querySelector("[data-hero-toggle]");
	const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
	const systemDark = matchMedia("(prefers-color-scheme: dark)");
	let choice = null;

	function updateButton() {
		reel.toggleAttribute("data-video-playing", !video.paused);
		toggle.setAttribute(
			"aria-label",
			video.paused ? "Play hero video" : "Pause hero video",
		);
	}

	function showHeadline() {
		reel.removeAttribute("data-video-active");
	}

	function syncPlayback() {
		const theme =
			document.documentElement.dataset.theme ??
			(systemDark.matches ? "dark" : "light");
		const source =
			theme === "dark" ? video.dataset.videoDark : video.dataset.videoLight;
		const changed = video.getAttribute("src") !== source;

		if (changed) showHeadline();
		if (!(choice ?? !reducedMotion.matches)) {
			if (reducedMotion.matches) showHeadline();
			video.pause();
			return;
		}

		if (changed || video.error) video.src = source;
		video.play().catch(() => {
			showHeadline();
			updateButton();
		});
	}

	video.muted = true;
	toggle.hidden = false;
	video.addEventListener("playing", () => {
		reel.setAttribute("data-video-active", "");
		updateButton();
	});
	video.addEventListener("pause", updateButton);
	video.addEventListener("error", showHeadline);
	toggle.addEventListener("click", () => {
		choice = video.paused;
		syncPlayback();
	});
	document.addEventListener("change", (event) => {
		if (event.target.matches("[data-theme-select]")) syncPlayback();
	});
	systemDark.addEventListener("change", syncPlayback);
	reducedMotion.addEventListener("change", () => {
		if (reducedMotion.matches) choice = null;
		syncPlayback();
	});

	if (document.readyState === "complete") syncPlayback();
	else window.addEventListener("load", syncPlayback, { once: true });
}
