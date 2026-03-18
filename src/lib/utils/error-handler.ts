export function handleError(error: any) {
  console.error(error)

  return {
    message: error.message || "Something went wrong"
  }
}