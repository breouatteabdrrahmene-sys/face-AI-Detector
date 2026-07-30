export async function analyzeFace(imageFile) {

  const formData = new FormData();

  formData.append("file", imageFile);

  const response = await fetch("http://127.0.0.1:8000/analyze", {
    method: "POST",
    body: formData,
  });

  return await response.json();

}