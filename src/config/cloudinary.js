// Dados da conta no Cloudinary (painel > Settings).
// O upload preset precisa ser do tipo "Unsigned". A API Secret NÃO deve ficar no app.
export const CLOUDINARY_CLOUD_NAME = 't0o3wdzt';
export const CLOUDINARY_UPLOAD_PRESET = 'assets';
export const CLOUDINARY_API_KEY = '798598455676924';

export const CLOUDINARY_UPLOAD_URL = 'https://api.cloudinary.com/v1_1/' + CLOUDINARY_CLOUD_NAME + '/image/upload';
export const CLOUDINARY_DELETE_URL =
  'https://api.cloudinary.com/v1_1/' + CLOUDINARY_CLOUD_NAME + '/resources/image/upload';
