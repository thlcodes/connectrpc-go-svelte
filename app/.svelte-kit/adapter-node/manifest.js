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
		client: {start:"_app/immutable/entry/start.CPEU5aKS.js",app:"_app/immutable/entry/app.k_ShL12w.js",imports:["_app/immutable/entry/start.CPEU5aKS.js","_app/immutable/chunks/DmAOtgJT.js","_app/immutable/chunks/C4JFnouN.js","_app/immutable/chunks/Dbv8vwZ6.js","_app/immutable/entry/app.k_ShL12w.js","_app/immutable/chunks/C4JFnouN.js","_app/immutable/chunks/DX-Q8V-J.js","_app/immutable/chunks/BY6o_Ybp.js","_app/immutable/chunks/Dbv8vwZ6.js","_app/immutable/chunks/C5dMiHOA.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js'))
		],
		remotes: {
			'410dad': __memo(() => import('./chunks/remote-410dad.js'))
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

export const prerendered = new Set([]);

export const base = "";