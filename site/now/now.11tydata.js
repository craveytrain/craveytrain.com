import prettyDate from '../../utils/pretty-date.js'

// every file in this folder is a dated entry: YYYY-MM-DD.md, no front matter
export default {
	layout: 'now',
	'override:tags': ['now'],
	eleventyComputed: {
		title: data => `Now, ${prettyDate(data.page.date)}`,
		year: data => data.page.date.getUTCFullYear(),
	},
}
