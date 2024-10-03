import React, {memo} from 'react';
import {Stack} from "@mui/material";
import backgroundImage from "@/public/images/dashedBorder.png";
import {UploadPhotoIcon} from "@/public/icons/UploadPhoto.icon";
import {useDropzone} from "react-dropzone";

interface FileProps {
  setFile(file: File): void;
  file: File | null
}

const FileUI = ({file, setFile}: FileProps) => {

  const {getRootProps, getInputProps} = useDropzone({
    maxFiles: 1, multiple: false,
    onDrop: acceptedFiles1 => {
      setFile(acceptedFiles1[0])
    },
    useFsAccessApi: false,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpeg'],
    },
    maxSize: 10485760
  });

  return (
    <div {...getRootProps()} className="flex flex-col items-center gap-y-[12px] w-full">
      <input {...getInputProps()} type="file" className="hidden"/>
      <div className="text-[14px] text-white">
        {file ? "File uploaded" : "Upload one file"}
      </div>
      {file ? <Stack
        flexDirection={'row'}
        alignSelf="center"
        component="button"
        type="button"
        sx={{
          width: '117px',
          height: '117px', mx: 'auto',
          mb: 2,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundImage: `url(${URL.createObjectURL(file)})`
        }}
      >
      </Stack> : <Stack
        flexDirection={'row'}
        alignSelf="center"
        component="button"
        type="button"
        sx={{
          width: '117px',
          height: '117px', mx: 'auto',
          mb: 2,
          alignItems: 'center',
          justifyContent: 'center',
          background: `url(${backgroundImage.src})`
        }}
      >
        <UploadPhotoIcon />
      </Stack>}
    </div>
  );
};

export default memo(FileUI);
