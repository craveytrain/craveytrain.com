import fs from 'fs/promises'
import { IdAttributePlugin } from '@11ty/eleventy'
import eleventyNavigationPlugin from '@11ty/eleventy-navigation'
import { feedPlugin } from '@11ty/eleventy-plugin-rss'
import contentTags from './utils/content-tags.js'
import tagList from './utils/tag-list.js'
import { getWebmentionsForUrl, webmentionsByType } from './utils/webmentions.js'
import pluralize from './utils/pluralize.js'
import prettyDate from './utils/pretty-date.js'

const metadata = await fs
	.readFile('./data/metadata.json', 'utf8')
	.then(contents => JSON.parse(contents))

const feedDetails = {
	collection: {
		name: 'feed',
		limit: 0, // 0 means no limit
	},
	metadata: {
		language: 'en',
		title: metadata.title,
		subtitle: metadata.description,
		base: metadata.url,
		author: {
			name: metadata.author.name,
			email: '', // Optional
		},
	},
}

export default async function (eleventyConfig) {
	// Order matters, put this at the top of your configuration file.
	eleventyConfig.setInputDirectory('site')

	// This is relative to your input directory!
	eleventyConfig.setIncludesDirectory('../includes')

	// This is relative to your input directory!
	eleventyConfig.setLayoutsDirectory('../layouts')

	// This is relative to your input directory!
	eleventyConfig.setDataDirectory('../data')

	eleventyConfig.addPassthroughCopy({ 'static/img': 'img' })
	eleventyConfig.addPassthroughCopy({ 'static/favicons': 'favicons' })
	eleventyConfig.addPassthroughCopy({ 'static/cv': 'cv' })
	eleventyConfig.addPassthroughCopy({ 'static/slides': 'slides' })
	eleventyConfig.addPassthroughCopy({
		'node_modules/microlighter/dist/microlighter.min.js':
			'js/microlighter/microlighter.min.js',
	})
	eleventyConfig.addPassthroughCopy({
		'node_modules/microlighter/dist/grammars/bash.js':
			'js/microlighter/grammars/bash.js',
	})
	eleventyConfig.addPassthroughCopy({
		'node_modules/microlighter/dist/grammars/css.js':
			'js/microlighter/grammars/css.js',
	})
	eleventyConfig.addPassthroughCopy({
		'node_modules/microlighter/dist/grammars/html.js':
			'js/microlighter/grammars/html.js',
	})
	eleventyConfig.addPassthroughCopy({
		'node_modules/microlighter/dist/grammars/javascript.js':
			'js/microlighter/grammars/javascript.js',
	})
	eleventyConfig.addPassthroughCopy({ 'static/robots.txt': 'robots.txt' })

	// merge it deep
	eleventyConfig.setDataDeepMerge(true)

	// filter and sort nav items
	eleventyConfig.addPlugin(eleventyNavigationPlugin)

	// id attribute on every heading, for deep links
	eleventyConfig.addPlugin(IdAttributePlugin)

	eleventyConfig.addFilter('prettyDate', prettyDate)

	// https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-date-string
	eleventyConfig.addFilter('htmlDateString', dateObj =>
		dateObj ? dateObj.toISOString().slice(0, 10) : dateObj
	)

	eleventyConfig.addFilter('getWebmentionsForUrl', getWebmentionsForUrl)
	eleventyConfig.addFilter('webmentionsByType', webmentionsByType)

	eleventyConfig.addFilter('pluralize', pluralize)

	// generate tags
	eleventyConfig.addCollection('tagList', tagList)

	// combined feed: posts + dated now pages, sorted by date
	eleventyConfig.addCollection('feed', collectionApi =>
		[
			...collectionApi.getFilteredByTag('post'),
			...collectionApi.getFilteredByTag('now'),
		].sort((a, b) => a.date - b.date)
	)

	eleventyConfig.addFilter('contentTags', contentTags)

	// head filter - get first N items from array
	eleventyConfig.addFilter('head', (array, n) => {
		if (!Array.isArray(array) || array.length === 0) return []
		if (n < 0) {
			return array.slice(n)
		}
		return array.slice(0, n)
	})

	eleventyConfig.addPlugin(feedPlugin, {
		...feedDetails,
		type: 'rss', // or "rss", "json"
		outputPath: '/feed.xml',
	})

	eleventyConfig.addPlugin(feedPlugin, {
		...feedDetails,
		type: 'json', // or "rss", "json"
		outputPath: '/feed.json',
	})

	// Registered via a deferred plugin so it runs AFTER feedPlugin: the RSS
	// plugin registers a deprecated 2-arg absoluteUrl(url, base) during its own
	// (deferred) plugin phase, and a plain addFilter here would be overwritten by
	// it. Wrapping our 1-arg override in a plugin added last makes ours win.
	eleventyConfig.addPlugin(ec =>
		ec.addFilter('absoluteUrl', url => new URL(url, metadata.url).href)
	)
}
