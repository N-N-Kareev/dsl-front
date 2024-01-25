import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const getActivitiesRequest = async (
  page: number,
  isAdmin: boolean,
  entityType: string,
  action?: string,
  employeeId?: string,
  fromDate?: string,
  toDate?: string, setPage?: React.Dispatch<React.SetStateAction<number>>,
  setLoading?: React.Dispatch<React.SetStateAction<boolean>>,
 
  dateIsSetted?: boolean
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const companyId = sessionStorage.getItem('companyId');
  const userId = sessionStorage.getItem('userId');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  const updatedPage = page - 1;

  if (!accessToken) {
    window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };
    
    try {
      const response: Response = await fetch(
        isAdmin
          ? `${API_URL}/activities?companyId=${companyId}&size=10&page=${updatedPage}&entityType=${
              entityType === 'ALL' ? '' : entityType
            }&action=${action}&userId=${employeeId}&from=${fromDate}&to=${toDate}`
          : `${API_URL}/activities?userId=${userId}&size=10&page=${updatedPage}&entityType=${
              entityType === 'ALL' ? '' : entityType
            }&action=${action}&from=${fromDate}&to=${toDate}`,
        {
          method: 'GET',
          headers
        }
      );
      const data = await response.json();

      if (data.totalElements && !data.content.length) {
        const response: Response = await fetch(
          isAdmin
            ? `${API_URL}/activities?companyId=${companyId}&size=10&page=${1}&entityType=${
                entityType === 'ALL' ? '' : entityType
              }&action=${action}&userId=${employeeId}&from=${fromDate}&to=${toDate}`
            : `${API_URL}/activities?userId=${userId}&size=10&page=${1}&entityType=${
                entityType === 'ALL' ? '' : entityType
              }&action=${action}&from=${fromDate}&to=${toDate}`,
          {
            method: 'GET',
            headers
          }
        );
        const data = await response.json();
        if (response.ok) {
          if (setLoading) {
            setLoading(false)
          }
          if (setPage) {
            setPage(1)
          }
          // setLoading(false);
          return data;
        }
      }
      console.log(data)
      if (response.ok) {
        if (setLoading) {
          setLoading(false)
        }
        // setLoading(false);
        return data;
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );
      return console.log(e);
    }
  }
};
