-- Active: 1767112952723@@127.0.0.1@5432@olym_db


-- USERS
INSERT INTO "User" (
  id, name, email, password, role, provider, "createdAt", "updatedAt"
) VALUES
(
  'admin-uuid-1',
  'Admin User',
  'amsayed231@gmail.com',
  '$2b$10$R2UDeyBqsuGtTrNcvN7X6e3Nci15bhHf/u/lF8KTElRim09ZtZw62',
  'ADMIN',
  'CREDENTIALS',
  NOW(),
  NOW()
),
(
  'user-uuid-1',
  'Test User',
  'user@test.com',
  '$2b$10$R2UDeyBqsuGtTrNcvN7X6e3Nci15bhHf/u/lF8KTElRim09ZtZw62',
  'USER',
  'CREDENTIALS',
  NOW(),
  NOW()
);


-- ADDRESS
INSERT INTO "Address" (
  id, "userId", "fullName", phone, division, district, area, address, "createdAt"
) VALUES
(
  'address-uuid-1',
  'user-uuid-1',
  'Test User',
  '01700000000',
  'Dhaka',
  'Dhaka',
  'Mirpur',
  'House 10 Road 5',
  NOW()
);


-- CATEGORIES
INSERT INTO "Category" (
  id, name, slug
) VALUES
(
  'cat-uuid-1',
  'Electronics',
  'electronics'
),
(
  'cat-uuid-2',
  'Fashion',
  'fashion'
);


-- PRODUCTS
INSERT INTO "Product" (
  id, name, slug, description, price, discount, stock, status, "categoryId", "createdAt", "updatedAt"
) VALUES
(
  'product-uuid-1',
  'Wireless Headphones',
  'wireless-headphones',
  'High quality wireless headphones',
  120,
  10,
  50,
  'ACTIVE',
  'cat-uuid-1',
  NOW(),
  NOW()
),
(
  'product-uuid-2',
  'Smart Watch',
  'smart-watch',
  'Latest smart watch',
  200,
  20,
  30,
  'ACTIVE',
  'cat-uuid-1',
  NOW(),
  NOW()
),
(
  'product-uuid-3',
  'Men Hoodie',
  'men-hoodie',
  'Comfortable cotton hoodie',
  60,
  5,
  100,
  'ACTIVE',
  'cat-uuid-2',
  NOW(),
  NOW()
);


-- PRODUCT IMAGES
INSERT INTO "ProductImage" (
  id, url, "productId"
) VALUES
(
  'img-uuid-1',
  'https://example.com/headphone.jpg',
  'product-uuid-1'
),
(
  'img-uuid-2',
  'https://example.com/watch.jpg',
  'product-uuid-2'
),
(
  'img-uuid-3',
  'https://example.com/hoodie.jpg',
  'product-uuid-3'
);


-- REVIEW
INSERT INTO "Review" (
  id, rating, comment, "userId", "productId", approved, "createdAt"
) VALUES
(
  'review-uuid-1',
  5,
  'Great product!',
  'user-uuid-1',
  'product-uuid-1',
  true,
  NOW()
);


-- INQUIRY
INSERT INTO "Inquiry" (
  id,
  "userId",
  "addressId",
  "productId",
  "customerName",
  "customerEmail",
  "customerPhone",
  quantity,
  message,
  "preferredContact",
  "preferredTime",
  status,
  priority,
  "createdAt",
  "updatedAt"
) VALUES
(
  'inquiry-uuid-1',
  'user-uuid-1',
  'address-uuid-1',
  'product-uuid-1',
  'Test User',
  'user@test.com',
  '01700000000',
  2,
  'I want more details about this product',
  'Phone',
  'Evening',
  'PENDING',
  'MEDIUM',
  NOW(),
  NOW()
);