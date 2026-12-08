(function () {
	try {
		var pref = localStorage.getItem('undo_theme');
		if (pref !== 'light' && pref !== 'dark' && pref !== 'system') {
			pref = 'system';
		}
		var resolved =
			pref === 'system'
				? window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
					? 'dark'
					: 'light'
				: pref;
		document.documentElement.setAttribute('data-theme', resolved);
		document.documentElement.style.colorScheme = resolved;
	} catch {
		document.documentElement.setAttribute('data-theme', 'light');
	}
})();
