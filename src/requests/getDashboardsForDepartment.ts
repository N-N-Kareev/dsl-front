import { openSnackBarAction } from '../store/actions/openSnackBar';
import { Dashboard } from '../store/counter/dashboardsSlice';
import { Department } from '../store/counter/departmentsSlice';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const getDashboardsForDepartment = async (
 dashboards: Department[]
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

console.log(dashboards)
  if (!accessToken) {
    //window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const requests = dashboards.map(async (item)=> {
        const response =  await fetch(`${API_URL}/dashboards?departmentId=${item.id}&size=999`,
        {
          method: 'GET',
          headers
        }
      );   
      console.log(response)
      if (!response.ok) {
        throw new Error('Request failed');
      }
       const data: {
        totalElements: number,
        content: Dashboard[]
       } = await response.json();
       return { departmentId: item.id,
        content:data.content}
      })
      const responseData = await Promise.all(requests) ;
return responseData
  

     
    } catch (e) {
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );
      return console.log(e);
    }
  }
};
