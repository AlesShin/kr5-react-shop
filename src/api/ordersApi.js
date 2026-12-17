// Local mock only. The form payload is never transmitted or persisted.
export async function submitOrder() {
  await new Promise((resolve) => setTimeout(resolve, 650));
  return { id: `DS-${Date.now().toString(36).toUpperCase()}`, status: 'accepted' };
}
