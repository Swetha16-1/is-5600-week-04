const fs = require('fs').promises
const path = require('path')

const productsFile = path.join(__dirname, 'data/full-products.json')

// List products
async function list(options = {}) {
  const { offset = 0, limit = 25, tag } = options

  let products = JSON.parse(await fs.readFile(productsFile, 'utf-8'))

  if (tag) {
    products = products.filter(p =>
      p.tags && p.tags.includes(tag)
    )
  }

  return {
    total: products.length,
    data: products.slice(offset, offset + limit)
  }
}

// Get single product
async function get(id) {
  const products = JSON.parse(await fs.readFile(productsFile, 'utf-8'))
  return products.find(p => p.id === id) || null
}

module.exports = {
  list,
  get
}