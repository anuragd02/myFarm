import { put, list, del } from "@vercel/blob"

export async function uploadImage(file: File, folder = "plants") {
  try {
    const filename = `${folder}/${Date.now()}-${file.name}`
    const { url } = await put(filename, file, { access: "public" })
    return { success: true, url, filename }
  } catch (error) {
    console.error("Error uploading image:", error)
    return { success: false, error }
  }
}

export async function listImages(prefix = "plants") {
  try {
    const { blobs } = await list({ prefix })
    return { success: true, blobs }
  } catch (error) {
    console.error("Error listing images:", error)
    return { success: false, error }
  }
}

export async function deleteImage(url: string) {
  try {
    await del(url)
    return { success: true }
  } catch (error) {
    console.error("Error deleting image:", error)
    return { success: false, error }
  }
}
