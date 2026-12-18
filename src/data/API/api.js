
const API_URL = 'https://blogify-oquvchi.vercel.app/api'

export async function getPosts() {
  const response = await fetch(`${API_URL}/posts`)

  if (!response.ok) {
    throw new Error('Postlarni olishda xatolik')
  }

  return response.json()
}
