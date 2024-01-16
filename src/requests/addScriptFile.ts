export const addScriptFile = async (file: File, id: string, filePath:string,currentDraft?: string) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    const accessToken = sessionStorage.getItem('accessToken');
    // const draftId = sessionStorage.getItem('companyDraftId');
  
    if (!accessToken) {
      window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
      return null;
    } else {
      const headers = {
        Authorization: `Bearer ${accessToken}`,
      };
      const formData = new FormData();
   
      formData.append('file', file);
      try {
        const response: Response = await fetch(
          `${API_URL}/assets/SCRIPT/${id}/drafts/${currentDraft || id }/FILES?replace=false&path=${filePath}`,
          {
            method: 'POST',
            headers,
            body: formData,
            
          }
        );
                  const data = await response.json()
   console.log({data}, 'asdasd')
        if (response.status === 200) {
          alert('file send '); 

   
   return data
        }
  
      } catch (e) {
        return console.log(e);
      }
    }
  };
  