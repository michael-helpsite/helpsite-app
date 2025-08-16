export async function uploadToS3(
  file: Blob,
  filename: string,
  s3UploadSignature: any,
) {
  const key = `${s3UploadSignature.key_start}${filename}`;
  const formData = new FormData();

  formData.append("key", key);
  formData.append("acl", s3UploadSignature.acl);
  formData.append("AWSAccessKeyId", s3UploadSignature.access_key);
  formData.append("policy", s3UploadSignature.policy);
  formData.append("signature", s3UploadSignature.signature);
  formData.append("Content-Type", file.type);
  formData.append("x-requested-with", "xhr");
  formData.append("success_action_status", "201");
  formData.append("file", file);

  const uploadRes = await fetch(
    `https://${s3UploadSignature.bucket}.s3.amazonaws.com/`,
    {
      method: "POST",
      body: formData,
    },
  );

  if (!uploadRes.ok) {
    const errText = await uploadRes.text();
    throw new Error(`Failed to upload to S3: ${errText}`);
  }

  const cdnBase = process.env.NEXT_PUBLIC_CDN_HOST;

  return `${cdnBase}/${encodeURIComponent(key)}`;
}
