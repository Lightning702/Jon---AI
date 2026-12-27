export const promisify = (f) => (...a) => new Promise((gut, schlecht) => f(...a, (e, w) => (e ? schlecht(e) : gut(w))));
export default { promisify };
