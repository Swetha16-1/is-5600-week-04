const path = require('path')
const Products = require('./products')
const autoCatch = require('./lib/auto-catch')

function handleRoot(req, res) {
  res.sendFile(path.join(__dirname, 'public/index.html'))
}

async function listProducts(req, res) {
  const { offset = 0, limit = 25, tag } = req.query

  const result = await Products.list({
    offset: Number(offset),
    limit: Number(limit),
    tag
  })

  res.json(result)
}

async function getProduct(req, res, next) {
  const { id } = req.params

  const product = await Products.get(id)
  if (!product) return next()

  res.json(product)
}

async function createProduct(req, res) {
  console.log('Created product:', req.body)
  res.status(201).json(req.body)
}

async function updateProduct(req, res) {
  const { id } = req.params
  console.log(`Updated product ${id}`, req.body)

  res.status(200).json({ message: `Product ${id} updated` })
}

async function deleteProduct(req, res) {
  const { id } = req.params
  console.log(`Deleted product ${id}`)

  res.status(202).json({ message: `Product ${id} deleted` })
}

module.exports = autoCatch({
  handleRoot,
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
})