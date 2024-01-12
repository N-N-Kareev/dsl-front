export const addScriptFile = async (file: File, id: string) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    const accessToken = sessionStorage.getItem('accessToken');
    // const draftId = sessionStorage.getItem('companyDraftId');
  
    if (!accessToken) {
      window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
      return null;
    } else {
      
      const headers = {
        Authorization: `Bearer ${accessToken}`,
      };console.log(id)
      console.log(file)
      const formData = new FormData();
   
      formData.append('file', file);

      console.log(formData)
      console.log( `${API_URL}/assets/SCRIPT/${id}/drafts/${id}/FILES?replace=false&path=%2Fscripts%2F`)
      try {
        const response: Response = await fetch(
          `${API_URL}/assets/SCRIPT/${id}/drafts/${id}/FILES?replace=false&path=%2Fscripts/asd%2F`,
          {
            method: 'POST',
            headers,
            body: formData,
            
          }
        );
        
   
        if (response.status === 200) {
          alert('file send ');
        }
   const data = await response.json()
   return data
      } catch (e) {
        return console.log(e);
      }
    }
  };
  