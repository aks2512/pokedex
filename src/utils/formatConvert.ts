export const formatUploadInfo = (file: File, progress: number) => {
  const uploadingSize = file?.size >= 1000000 ? 'MB' : 'KB';
  const uploadedBytes = (
    (file.size || 0) *
    ((progress || 0) / (uploadingSize === 'KB' ? 100000 : 100000000))
  )?.toFixed(1);
  const uploadFileSize = (
    file.size / (uploadingSize === 'KB' ? 1000 : 1000000)
  )?.toFixed(1);
  return {
    inProgress: `${uploadedBytes}${uploadingSize} de ${uploadFileSize}${uploadingSize}`,
    finalized: `${uploadFileSize}${uploadingSize} de ${uploadFileSize}${uploadingSize}`,
  };
};
