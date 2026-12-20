// e.g. "Jul 4, 2026"
export default date =>
	date
		? date.toLocaleDateString('en-US', {
				month: 'short',
				day: 'numeric',
				year: 'numeric',
				timeZone: 'UTC',
			})
		: date
