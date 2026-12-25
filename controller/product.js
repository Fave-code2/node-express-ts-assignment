const products = [];
let nextId = 1;

exports.getAllProducts = (req, res, next) => {
  res.status(200).json(products);
};

exports.getProduct = (req, res, next) => {
  const prodId = Number(req.params.id);
  const product = products.find((p) => p.id === prodId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
};

exports.addProduct = (req, res, next) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(404).json({ message: "Please add a name and price" });
  }

  const product = { id: nextId++, name, price };
  products.push(product);

  res.status(201).json(product);
};

exports.editProduct = (req, res, next) => {
  const prodId = Number(req.params.id);
  const product = products.find((p) => p.id === prodId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { name, price } = req.body;

  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;

  res.status(200).json(product);
};

exports.deleteProduct = (req, res, next) => {
  const prodId = Number(req.params.id);
  const product = products.findIndex((p) => p.id === prodId);

  if (!product === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  products.splice(product, 1);

  res.status(200).json({});
};
