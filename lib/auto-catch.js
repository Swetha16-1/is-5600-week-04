module.exports = function autoCatch(routes) {
  const wrapped = {}

  for (const key in routes) {
    wrapped[key] = function (...args) {
      const fn = routes[key]
      return fn(...args).catch(args[2])
    }
  }

  return wrapped
}
