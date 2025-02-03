export const getStorageData = async (
  storageId: string,
  databaseId: string,
  tableName: string,
  columnName: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    //window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/storages/${storageId}/db/${databaseId}/tables/${tableName}/data?column=${columnName}`,
        {
          method: "GET",
          headers,
        },
      );
      const data = await response.json();

      if (response.ok) {
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
