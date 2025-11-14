export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["robots.txt"]),
	mimeTypes: {".txt":"text/plain"},
	_: {
		client: {start:"_app/immutable/entry/start.Bonvzpmo.js",app:"_app/immutable/entry/app.DzIbr8FY.js",imports:["_app/immutable/entry/start.Bonvzpmo.js","_app/immutable/chunks/B6rZPpX7.js","_app/immutable/chunks/CGoevgvA.js","_app/immutable/chunks/DXy-qXzW.js","_app/immutable/entry/app.DzIbr8FY.js","_app/immutable/chunks/CGoevgvA.js","_app/immutable/chunks/DB9sv5ko.js","_app/immutable/chunks/Ch_5Zkrf.js","_app/immutable/chunks/DXy-qXzW.js","_app/immutable/chunks/B7bh8O4f.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
