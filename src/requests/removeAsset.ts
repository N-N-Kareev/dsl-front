import qs from 'qs';
import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

enum EAssetType {
  SCRIPT,
  SCRIPT_BLOCK,
  SCRIPT_BLOCK_IO,
  SCRIPT_BLOCK_ELEMENT,
  SCRIPT_INSTANCE_CONF,
  WIDGET_TEMPLATE,
  WIDGET_TEMPLATE_CONF_ELEMENT,
  COMPANY,
  DEPARTMENT,
  USER,
  DASHBOARD,
  WIDGET_CONF,
  STORAGE,
  DATABASE_IMPORT
}

export const removeAsset = async ({
  assetType,
  draftId,
  ids,
  resourceId
}: {
  assetType: keyof typeof EAssetType;
  resourceId: string;
  draftId: string;
  ids: string[];
}) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');

  if (!accessToken) {
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      await fetch(
        `${API_URL}/assets/${assetType}/${resourceId}/drafts/${draftId}?${qs.stringify({ id: ids }, { arrayFormat: 'repeat' })}`,
        {
          method: 'DELETE',
          headers
        }
      );
    } catch (e) {
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );

      throw e;
    }
  }
};
