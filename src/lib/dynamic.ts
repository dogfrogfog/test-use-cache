export async function getDynamicData() {
  const timestamp = Date.now();
  const data = {
    message: "This is always dynamic data",
    timestamp,
    formatted: new Date(timestamp).toISOString(),
  };
  
  // Simulate some async work
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return data;
}