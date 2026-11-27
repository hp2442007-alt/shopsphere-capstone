export function navigate(path){location.hash=path}
export function getRoute(){const raw=location.hash.slice(1)||"/";const [path,query] = raw.split("?");return {path:path||"/",params:new URLSearchParams(query||"")}}
export function startRouter(render){window.addEventListener("hashchange",render);render()}
