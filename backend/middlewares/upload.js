import fs from 'fs'
import path from 'path'
import multer from 'multer'

function fileFilter(_req, file, cb) {
  if (file.mimetype && file.mimetype.startsWith('image/')) {
    cb(null, true)
  } else {
    cb(new Error('Only image files are allowed.'))
  }
}

function createImageUploader(folder, filenamePrefix, fieldName = 'image') {
  const uploadDir = path.join(process.cwd(), 'uploads', folder)
  fs.mkdirSync(uploadDir, { recursive: true })

  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, uploadDir)
    },
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname) || '.png'
      const safeExt = ext.slice(0, 10)
      cb(null, `${filenamePrefix}-${Date.now()}${safeExt}`)
    },
  })

  return multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 },
  }).single(fieldName)
}

export const purchaseUpload = createImageUploader('purchases', 'receipt', 'receipt')
export const foodUpload = createImageUploader('foods', 'food', 'image')
export const categoryUpload = createImageUploader('categories', 'category', 'image')
export const tenantLogoUpload = createImageUploader('tenants', 'logo', 'logo')
export const promotionUpload = createImageUploader('promotions', 'promotion', 'image')
